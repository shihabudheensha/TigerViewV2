namespace TigerViewAPI.DTOs.Authentication
{
    public class LoginResponse
    {
        public required string AccessToken { get; set; }
        public DateTime ExpiresOn { get; set; } 

    }
}
