using Microsoft.AspNetCore.Authorization;
using Microsoft.AspNetCore.Http;
using Microsoft.AspNetCore.Mvc;
using TigerViewAPI.DTOs.Pacs;
using TigerViewAPI.Services.Interfaces;

namespace TigerViewAPI.Controllers
{
    [Route("api/[controller]")]
    [ApiController]
    public class PacsServersController : ControllerBase
    {
        private readonly IDicomPacsService _dicomPacsService;
        public PacsServersController(IDicomPacsService dicomPacsService)
        {
            _dicomPacsService = dicomPacsService;
        }

        [Authorize]
        [HttpGet("available")]
        public async Task<IActionResult> GetAvailableServers()
        {
            var response = await _dicomPacsService.GetAvailableServersAsync();

            return Ok(response);
        }
    }
}
