namespace TigerViewAPI.DTOs.Users
{
    public class UpdateUserRequest
    {
        public required int RoleId { get; set; }
        public required string FirstName { get; set; }
        public required string LastName { get; set; }    
        public required string Email { get; set; }     

    }
}
