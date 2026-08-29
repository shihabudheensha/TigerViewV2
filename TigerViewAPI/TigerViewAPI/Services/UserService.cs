using Microsoft.AspNetCore.Identity;
using TigerViewAPI.Common.Constants;
using TigerViewAPI.Common.Exceptions;
using TigerViewAPI.DTOs.Common;
using TigerViewAPI.DTOs.Users;
using TigerViewAPI.Entities.Users;
using TigerViewAPI.Repositories.Interfaces;
using TigerViewAPI.Services.Interfaces;

namespace TigerViewAPI.Services
{
    public class UserService : IUserService
    {
        private readonly IUserRepository _userRepository;
        private readonly ICurrentUserService _currentUserService;
        public UserService(IUserRepository userRepository,
            ICurrentUserService currentUserService)
        {
            _userRepository = userRepository;
            _currentUserService = currentUserService;
        }
        public async Task<UserResponse> CreateUserAsync(CreateUserRequest request)
        {
            var existingUser = await _userRepository.
                GetByEmailAsync(request.Email);

            if (existingUser is not null)
                throw new ConflictException("Email already exists.");

            var role = await _userRepository.
                GetRoleByIdAsync(request.RoleId);

            if (role is null)
                throw new NotFoundException("Role not found.");

            var user = new User()
            {
                RoleId = request.RoleId,
                FirstName = request.FirstName,
                LastName = request.LastName,
                Email = request.Email,
                CreatedOn = DateTime.UtcNow,
                CreatedBy = _currentUserService.UserId,
                IsDeleted = false,
            };

            var passwordHasher = new PasswordHasher<User>();
            user.PasswordHash = passwordHasher.
                HashPassword(user,request.Password);

            await _userRepository.AddAsync(user);
            await _userRepository.SaveChangesAsync();

            return new UserResponse() {
                Id = user.Id,
                FirstName = user.FirstName,
                LastName = user.LastName,
                RoleId = user.RoleId,
                RoleName = role.Name,
                Email = user.Email,
            };

        }
        public async Task<PagedResponse<UserResponse>> GetUserAsync(PageRequest request)
        {
            var pagedUsers = await _userRepository.GetUsersAsync(request);

            return new PagedResponse<UserResponse>()
            {
                TotalCount = pagedUsers.TotalCount,
                PageNumber = request.PageNumber,
                PageSize = request.PageSize,
                Items = pagedUsers.Items.Select(user => new UserResponse()
                {
                    Id = user.Id,
                    FirstName = user.FirstName,
                    LastName = user.LastName,
                    RoleId = user.RoleId,
                    RoleName = user.Role.Name,
                    Email = user.Email,
                    LastLogin = user.LastLogin,
                }).ToList()
            };
        }
        public async Task<UserResponse> GetUserByIdAsync(int Id) {

            var user = await _userRepository.GetByIdAsync(Id);

            if (user is null)
                throw new NotFoundException("User not found.");

            return new UserResponse()
            {

                Id = user.Id,
                FirstName = user.FirstName,
                LastName = user.LastName,
                RoleId = user.RoleId,
                RoleName = user.Role.Name,
                Email = user.Email,
            };
        }

        public async Task<UserResponse> UpdateUserAsync(int id,UpdateUserRequest request)
        {
            var user = await _userRepository.GetByIdForUpdateAsync(id);

            if (user is null)
                throw new NotFoundException("User not found");

            var role = await _userRepository.GetRoleByIdAsync(request.RoleId);

            if(role is null)
                throw new NotFoundException("Role not found");

            var emailExist = await _userRepository.IsEmailExistsAsync(request.Email,id);

            if (emailExist)
                throw new ConflictException("Email already exist");

            user.RoleId =  request.RoleId;
            user.FirstName = request.FirstName.Trim();
            user.LastName = request.LastName.Trim();
            user.Email = request.Email.Trim();
            user.ModifiedBy = _currentUserService.UserId;
            user.ModifiedOn = DateTime.UtcNow;

            await _userRepository.SaveChangesAsync();

            return new UserResponse()
            {
                Id = user.Id,
                FirstName = user.FirstName,
                LastName = user.LastName,
                RoleId = user.RoleId,
                RoleName = user.Role.Name,
                Email = user.Email,
            };
        }

        public async Task DeleteUserAsync(int id)
        {
            var user = await _userRepository.GetByIdForUpdateAsync(id);

            if (user is null)
                throw new NotFoundException("User not found");

            if (user.Id == RoleIds.Admin)
                throw new BadRequestException("Super Admin cannot be deleted.");

            if (user.Id == _currentUserService.UserId)
                throw new BadRequestException ("You cannot delete your own account.");

            user.IsDeleted = true;
            user.DeletedBy = _currentUserService.UserId;
            user.DeletedOn = DateTime.UtcNow;

            await _userRepository.SaveChangesAsync();
         
        }
        public async Task<List<RoleResponse>> GetRolesAsync()
        {
            var roles = await _userRepository.GetRolesAsync();

            return roles.Select(role => new RoleResponse
            {
                Id = role.Id,
                Name = role.Name
            }).ToList();
        }
    }
}
