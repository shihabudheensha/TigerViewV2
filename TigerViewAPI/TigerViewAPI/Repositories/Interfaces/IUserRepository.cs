using TigerViewAPI.DTOs.Common;
using TigerViewAPI.DTOs.Users;
using TigerViewAPI.Entities.Users;

namespace TigerViewAPI.Repositories.Interfaces
{
    public interface IUserRepository
    {
        Task<User?> GetByEmailAsync(string email);
        Task<Role?> GetRoleByIdAsync(int roleId);

        Task AddAsync(User user);
        Task SaveChangesAsync();

        Task<PagedResult<User>> GetUsersAsync(PageRequest request);

        Task<User?> GetByIdAsync(int Id);

        Task<User?> GetByIdForUpdateAsync(int id);

        Task<bool> IsEmailExistsAsync(string email, int excludeUserId);

        Task<List<Role>> GetRolesAsync();
    }
}
