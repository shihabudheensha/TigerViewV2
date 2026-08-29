using Microsoft.Extensions.Options;
using System.Security.Cryptography;
using System.Text;
using TigerViewAPI.Common.Authentication;
using TigerViewAPI.DTOs.Authentication;
using TigerViewAPI.Entities.Authentication;
using TigerViewAPI.Repositories.Interfaces;
using TigerViewAPI.Services.Interfaces;

namespace TigerViewAPI.Services
{
    public class RefreshTokenService : IRefreshTokenService 
    {
        private readonly IRefreshTokenRepository _refreshTokenRepository;
        private readonly JwtSettings _jwtSettings;

        public RefreshTokenService(
            IRefreshTokenRepository refreshTokenRepository,
            IOptions<JwtSettings> jwtSettings)
        {
            _refreshTokenRepository = refreshTokenRepository;
            _jwtSettings = jwtSettings.Value;
        }
        public async Task<RefreshTokenResult> CreateAsync(int userId)
        {
            var rawToken = GenerateToken();

            var tokenHash = HashToken(rawToken);

            var refreshToken = new RefreshToken
            {
                UserId = userId,
                TokenHash = tokenHash,
                CreatedOn = DateTime.UtcNow,
                ExpiresOn = DateTime.UtcNow.AddDays(
                    _jwtSettings.RefreshTokenExpiryInDays)
            };

            await _refreshTokenRepository.AddAsync(refreshToken);
           
            return new RefreshTokenResult
            {
                Token = rawToken,
                UserId = userId,
                ExpiresOn = refreshToken.ExpiresOn
            };
        }
        public async Task<RefreshTokenResult?> ValidateAsync(string token)
        {
            var tokenHash = HashToken(token);

            var refreshToken = await _refreshTokenRepository
                .GetByTokenHashAsync(tokenHash);

            if (refreshToken is null)
                return null;

            if (refreshToken.RevokedOn is not null)
                return null;

            if (refreshToken.ExpiresOn <= DateTime.UtcNow)
                return null;

            return new RefreshTokenResult
            {
                Token = token,
                UserId = refreshToken.UserId
            };
        }
        public async Task RevokeAsync(string token)
        {
            var tokenHash = HashToken(token);

            var refreshToken = await _refreshTokenRepository
                .GetByTokenHashAsync(tokenHash);

            if (refreshToken is null)
                return;

            if (refreshToken.RevokedOn is not null)
                return;

            refreshToken.RevokedOn = DateTime.UtcNow;

        }
        private string GenerateToken()
        {
            var bytes = RandomNumberGenerator.GetBytes(64);

            return Convert.ToBase64String(bytes);
        }

        private string HashToken(string token)
        {
            var bytes = Encoding.UTF8.GetBytes(token);

            var hash = SHA256.HashData(bytes);

            return Convert.ToHexString(hash);
        }
    }
    
}
