using System.IdentityModel.Tokens.Jwt;
using System.Security.Claims;
using TigerViewAPI.Services.Interfaces;

namespace TigerViewAPI.Services
{
    public class CurrentUserService : ICurrentUserService
    {
        private readonly IHttpContextAccessor _httpContextAccessor;
        public CurrentUserService(IHttpContextAccessor httpContextAccessor)
        {
            _httpContextAccessor = httpContextAccessor;
        }

        public int? UserId
        {
            get
            {
                var user = _httpContextAccessor.HttpContext?.User;
                var value = user?.FindFirst(ClaimTypes.NameIdentifier)?.Value;

                return int.TryParse(value, out var id) ? id : null;
            }
        }

        public bool IsAuthenticated => 
            _httpContextAccessor.HttpContext?.User?.Identity?.IsAuthenticated ?? false;
    }
}
