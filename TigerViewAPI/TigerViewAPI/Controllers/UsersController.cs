using Microsoft.AspNetCore.Authorization;
using Microsoft.AspNetCore.Http;
using Microsoft.AspNetCore.Mvc;
using TigerViewAPI.Common.Constants;
using TigerViewAPI.DTOs.Common;
using TigerViewAPI.DTOs.Users;
using TigerViewAPI.Entities.Users;
using TigerViewAPI.Services.Interfaces;

namespace TigerViewAPI.Controllers
{
    [Route("api/[controller]")]
    [ApiController]
    public class UsersController : ControllerBase
    {
        private readonly IUserService _userService;
        public UsersController(IUserService userService)
        {
            _userService = userService;
        }

        [HttpPost]
        [Authorize(Roles = Roles.Admin)]
        public async Task<IActionResult> CreateUser([FromBody] CreateUserRequest request)
        {
            var user = await _userService.CreateUserAsync(request);

            return Created(string.Empty,user);
        }

        [HttpGet]
        [Authorize]
        public async Task<IActionResult> GetUsers([FromQuery] PageRequest request)
        {
            var response = await _userService.GetUserAsync(request);

            return Ok(response);
        }

        [HttpGet("{id:int}")]
        [Authorize]
        public async Task<IActionResult> GetUserById(int id) { 
        
            var response = await _userService.GetUserByIdAsync(id);

            return Ok(response);
        }

        [HttpPut("{id:int}")]
        [Authorize(Roles = Roles.Admin)]
        public async Task<IActionResult> UpdateUser(int id,[FromBody]UpdateUserRequest request)
        {
            var response = await _userService.UpdateUserAsync(id,request);

            return Ok(response);
        }

        [HttpDelete("{id:int}")]
        [Authorize(Roles = Roles.Admin)]
        public async Task<IActionResult> DeleteUserAsync(int id)
        {
            await _userService.DeleteUserAsync(id);
            return NoContent();
        }

        [HttpGet("roles")]
        [Authorize]
        public async Task<IActionResult> GetRoles()
        {
            var roles = await _userService.GetRolesAsync();

            return Ok(roles);
        }

    }
}
