namespace TigerViewAPI.DTOs.Authentication
{
    public class RefreshTokenResult
    {
        public string Token { get; set; } = string.Empty;

        public int UserId { get; set; }

        public DateTime ExpiresOn { get; set; }
    }
}
