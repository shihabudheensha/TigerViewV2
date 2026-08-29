namespace TigerViewAPI.DTOs.Users
{
    public class UserResponse
    {
        public int Id { get; set; } 
        public required string FirstName { get; set; }
        public required string LastName { get; set; }
        public int RoleId { get; set; }
        public required string RoleName { get; set; }
        public required string Email { get; set; }
        public DateTimeOffset? LastLogin { get; set; }

    }
}
