using Microsoft.EntityFrameworkCore;
using TigerViewAPI.Data;
using TigerViewAPI.DTOs.Common;
using TigerViewAPI.DTOs.Users;
using TigerViewAPI.Entities.Users;
using TigerViewAPI.Repositories.Interfaces;

namespace TigerViewAPI.Repositories
{
    public class UserRepository : IUserRepository
    {
        private readonly ApplicationDbContext _context;
        public UserRepository(ApplicationDbContext context)
        {
            _context = context;
        }
        public async Task<User?> GetByEmailAsync(string email)
        {
            return await _context.Users
                .Include(x=> x.Role)
                .SingleOrDefaultAsync(x => x.Email == email);
        }
        public async Task<Role?> GetRoleByIdAsync(int roleId)
        {
            return await _context.Roles.
                SingleOrDefaultAsync(x => x.Id == roleId);
        }
        public async Task<List<Role>> GetRolesAsync()
        {
            return await _context.Roles
                .AsNoTracking()
                .ToListAsync();
        }
        public async Task AddAsync(User user)
        {
            await _context.Users.AddAsync(user);
        }
        public async Task SaveChangesAsync()
        {
            await _context.SaveChangesAsync();
        }

        public async Task<PagedResult<User>> GetUsersAsync(PageRequest request)
        {
            var query =  _context.Users
                .AsNoTracking()
                .Include(x => x.Role)
                .Where(x => !x.IsDeleted);

            if (!string.IsNullOrWhiteSpace(request.Search))
            {
                var search = $"%{request.Search.Trim()}%";

                query = query.Where(
                    x => EF.Functions.Like(x.FirstName,search) ||
                    EF.Functions.Like(x.LastName,search) ||
                    EF.Functions.Like(x.Email,search) ||
                    EF.Functions.Like(x.FirstName + " " + x.LastName, search));
            }
            
            var count = await query.CountAsync();

            var users = await query.OrderByDescending(x => x.Id)
                .Skip((request.PageNumber - 1) * request.PageSize)
                .Take(request.PageSize).ToListAsync();

            return new PagedResult<User>()
            {
                TotalCount = count,
                Items = users
            };
        }

        // Read only cant use for update
        public async Task<User?> GetByIdAsync(int Id)
        {
            return await _context.Users
                .AsNoTracking()
                .Include(x=>x.Role)
                .FirstOrDefaultAsync(x=>x.Id==Id && !x.IsDeleted);
            
        }

        public async Task<User?> GetByIdForUpdateAsync(int id)
        {
            return await _context.Users
                .Include(x=>x.Role)
                .FirstOrDefaultAsync(x=> x.Id == id && !x.IsDeleted);
        }
        
        public async Task<bool> IsEmailExistsAsync(string email,int excludeUserId)
        {
            return await _context.Users.AnyAsync(
                x => x.Id != excludeUserId &&
                x.Email == email
                );
        }
    }
}
