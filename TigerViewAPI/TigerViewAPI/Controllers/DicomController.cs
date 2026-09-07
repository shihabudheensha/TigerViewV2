using Microsoft.AspNetCore.Authorization;
using Microsoft.AspNetCore.Http;
using Microsoft.AspNetCore.Mvc;
using Microsoft.EntityFrameworkCore;
using TigerViewAPI.Data;
using TigerViewAPI.DTOs.Dicom;
using TigerViewAPI.Services;
using TigerViewAPI.Services.Interfaces;

namespace TigerViewAPI.Controllers
{
    [Route("api/[controller]")]
    [ApiController]
    public class DicomController : ControllerBase
    {
        private readonly IDicomService _dicomService;
        private readonly IWebHostEnvironment _environment;
        private readonly ApplicationDbContext _context;

        public DicomController(IDicomService dicomService,
            ApplicationDbContext context,
            IWebHostEnvironment environment)
        {
            _dicomService = dicomService;
            _context = context;
            _environment = environment;
        }

        [HttpPost("uploads")]
        [Authorize]
        public async Task<IActionResult> CreateUpload([FromBody] CreateDicomUploadRequest request)
        {
            var response = await _dicomService.CreateUploadAsync(request);

            return Created(string.Empty, response);
        }

        [HttpPost("uploads/{uploadGroupId:int}/files")]
        [Authorize]
        public async Task<IActionResult> UploadFiles(int uploadGroupId,
            [FromForm] UploadDicomFilesRequest request)
        {
            var response = await _dicomService.UploadFilesAsync(uploadGroupId,request);

            return Ok(response);
        }

        [HttpGet("images/{imageId}/file")]
        public async Task<IActionResult> GetDicomFile(int imageId)
        {
            var result = await _dicomService.GetDicomFileAsync(imageId);

            return File(result.Stream,
                "application/dicom",
                result.FileName,
                enableRangeProcessing: true);
        }

        [HttpGet("images/{imageId}/thumbnail")]
        //[Authorize]
        public async Task<IActionResult> GetThumbnail(int imageId)
        {
            var result = await _dicomService.GetThumbnailAsync(imageId);

            return File(result.Stream,
                "image/jpeg",
                result.FileName);
        }

        [HttpPost("pacs/send")]
        [Authorize]
        public async Task<IActionResult> SendDicomToPacs([FromBody] SendDicomToPacsRequest request)
        {
            var response = await _dicomService.SendDicomToPacsAsync(request);

            return Ok(response);
        }

        [HttpGet("test/{fileId:int}")]
        public async Task<IActionResult> GetDicomFile1(int fileId)
        {
            var dicomFile = await _context.DicomImages
                .AsNoTracking()
                .FirstOrDefaultAsync(x => x.Id == fileId);

            if (dicomFile == null)
            {
                return NotFound(new
                {
                    status = 404,
                    message = "DICOM file not found."
                });
            }

            var filePath = Path.Combine(
                _environment.ContentRootPath,
                dicomFile.FilePath
            );

            if (!System.IO.File.Exists(filePath))
            {
                return NotFound(new
                {
                    status = 404,
                    message = "DICOM file does not exist."
                });
            }

            var stream = new FileStream(
                filePath,
                FileMode.Open,
                FileAccess.Read,
                FileShare.Read
            );

            return File(
                stream,
                "application/dicom",
                enableRangeProcessing: true
            );
        }
        [HttpPost("pacs/test-send/{imageId:int}")]
        [Authorize]
        public async Task<IActionResult> TestSendToPacs(int imageId)
        {
            await _dicomService.SendDicomToPacsAsync(imageId);

            return Ok(new
            {
                success = true,
                message = "DICOM file sent successfully to PACS."
            });
        }
    }
}
