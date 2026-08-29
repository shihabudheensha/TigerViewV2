namespace TigerViewAPI.DTOs.Authentication
{
    public class LoginResult
    {
        public LoginResponse Response { get; set; } = null!;

        public string RefreshToken { get; set; } = string.Empty;

        public DateTime RefreshTokenExpiresOn { get; set; }
    }
}
