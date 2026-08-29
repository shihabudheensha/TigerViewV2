using TigerViewAPI.DTOs.Common;
using TigerViewAPI.DTOs.Users;

namespace TigerViewAPI.Services.Interfaces
{
    public interface IUserService
    {
        Task<UserResponse> CreateUserAsync(CreateUserRequest request);
        Task<PagedResponse<UserResponse>> GetUserAsync(PageRequest request);

        Task<UserResponse> GetUserByIdAsync(int Id);

        Task<UserResponse> UpdateUserAsync(int id, UpdateUserRequest request);

        Task DeleteUserAsync(int id);

        Task<List<RoleResponse>> GetRolesAsync();
    }
}
