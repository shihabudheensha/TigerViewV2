using Microsoft.AspNetCore.Identity;
using Microsoft.Extensions.Options;
using Microsoft.IdentityModel.Tokens;
using System.IdentityModel.Tokens.Jwt;
using System.Security.Claims;
using System.Text;
using TigerViewAPI.Common.Authentication;
using TigerViewAPI.Common.Exceptions;
using TigerViewAPI.DTOs.Authentication;
using TigerViewAPI.DTOs.Users;
using TigerViewAPI.Entities.Users;
using TigerViewAPI.Repositories.Interfaces;
using TigerViewAPI.Services.Interfaces;

namespace TigerViewAPI.Services
{
    public class AuthService : IAuthService
    {
        private readonly IUserRepository _userRepository;
        private readonly IRefreshTokenService _refreshTokenService;
        private readonly JwtSettings _jwtSettings;
        private readonly ICurrentUserService _currentUserService;
        public AuthService(IUserRepository userRepository,
            IOptions<JwtSettings> jwtOptions,
            IRefreshTokenService refreshTokenService,
            ICurrentUserService currentUserService)
        {
            _userRepository = userRepository;
            _jwtSettings = jwtOptions.Value;
            _refreshTokenService = refreshTokenService;
            _currentUserService = currentUserService;
        }
        public async Task<LoginResult> LoginAsync(LoginRequest request)
        {
            var user = await _userRepository.GetByEmailAsync(request.Email);

            if (user is null) 
                throw new UnauthorizedException("Invalid email or password.");

            var passwordHasher = new PasswordHasher<User>();
            var result = passwordHasher.VerifyHashedPassword(
                user,
                user.PasswordHash,
                request.Password);

            if (result == PasswordVerificationResult.Failed)
                throw new UnauthorizedException("Invalid email or password.");

            user.LastLogin = DateTimeOffset.UtcNow;
            await _userRepository.SaveChangesAsync();
            var response = GenerateToken(user);

            var refreshToken = await _refreshTokenService.CreateAsync(user.Id);
           
            /* this call update both user.LastLogin
            and adding refresh token in Db */
            await _userRepository.SaveChangesAsync();

            return new LoginResult
            {
                Response = response,
                RefreshToken = refreshToken.Token,
                RefreshTokenExpiresOn = refreshToken.ExpiresOn
            };
        }
        public async Task<LoginResult> RefreshTokenAsync(string refreshToken)
        {
            var tokenResult = await _refreshTokenService
                .ValidateAsync(refreshToken);

            if (tokenResult is null)
                throw new UnauthorizedException("Invalid refresh token.");

            var user = await _userRepository.GetByIdAsync(tokenResult.UserId);

            if (user is null || user.IsDeleted)
                throw new UnauthorizedException("Invalid refresh token.");

            var response = GenerateToken(user);

            var newRefreshToken = await _refreshTokenService
                .CreateAsync(user.Id);

            await _refreshTokenService.RevokeAsync(refreshToken);

            await _userRepository.SaveChangesAsync();

            return new LoginResult
            {
                Response = response,
                RefreshToken = newRefreshToken.Token,
                RefreshTokenExpiresOn = newRefreshToken.ExpiresOn
            };
        }
        public async Task LogoutAsync(string refreshToken)
        {
            await _refreshTokenService.RevokeAsync(refreshToken);
            await _userRepository.SaveChangesAsync();
        }
        public async Task<UserResponse> GetCurrentUserAsync()
        {
            var userId = _currentUserService.UserId;

            if (userId is null)
                throw new UnauthorizedException("User is not authenticated.");

            var user = await _userRepository.GetByIdAsync(userId.Value);

            if (user is null)
                throw new NotFoundException("User not found.");

            return new UserResponse
            {
                Id = user.Id,
                FirstName = user.FirstName,
                LastName = user.LastName,
                Email = user.Email,
                RoleId = user.RoleId,
                RoleName = user.Role.Name,
                LastLogin = user.LastLogin,
            };
        }
        private LoginResponse GenerateToken(User user)
        {
            var claims = new List<Claim>() {

              new(JwtRegisteredClaimNames.Sub,user.Id.ToString()),
              new(JwtRegisteredClaimNames.Email,user.Email),
              new(ClaimTypes.Role,user.Role.Name),
              new(JwtRegisteredClaimNames.Jti,Guid.NewGuid().ToString())

            };

            var securityKey = new SymmetricSecurityKey(
                Encoding.UTF8.GetBytes(_jwtSettings.SecretKey));

            var credentials = new SigningCredentials(securityKey,
                SecurityAlgorithms.HmacSha256);

            var token = new JwtSecurityToken(
                    issuer: _jwtSettings.Issuer,
                    audience:_jwtSettings.Audience,
                    claims : claims,
                    expires : DateTime.UtcNow.AddMinutes(_jwtSettings.ExpiryInMinutes),
                    signingCredentials : credentials
                );

            var accessToken = new JwtSecurityTokenHandler()
                .WriteToken(token);

            return new LoginResponse() { 
                AccessToken = accessToken,
                ExpiresOn = token.ValidTo
            };

        }
    }
}
