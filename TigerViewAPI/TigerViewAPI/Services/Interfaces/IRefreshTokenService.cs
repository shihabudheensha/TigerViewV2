using TigerViewAPI.DTOs.Authentication;

namespace TigerViewAPI.Services.Interfaces
{
    public interface IRefreshTokenService
    {
        Task<RefreshTokenResult> CreateAsync(int userId);

        Task<RefreshTokenResult?> ValidateAsync(string token);
       
        Task RevokeAsync(string token);
    }
}
