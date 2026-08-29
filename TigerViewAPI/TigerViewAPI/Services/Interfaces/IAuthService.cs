
using TigerViewAPI.DTOs.Authentication;
using TigerViewAPI.DTOs.Users;

namespace TigerViewAPI.Services.Interfaces
{
    public interface IAuthService
    {
        Task<LoginResult> LoginAsync(LoginRequest request);
        Task<LoginResult> RefreshTokenAsync(string refreshToken);

        Task LogoutAsync(string refreshToken);
        Task<UserResponse> GetCurrentUserAsync();
    }
}
