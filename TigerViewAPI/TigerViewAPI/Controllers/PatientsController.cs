using Microsoft.AspNetCore.Authorization;
using Microsoft.AspNetCore.Mvc;
using TigerViewAPI.Common.Constants;
using TigerViewAPI.DTOs.Common;
using TigerViewAPI.DTOs.Patients;
using TigerViewAPI.Services.Interfaces;

namespace TigerViewAPI.Controllers
{
    [Route("api/[controller]")]
    [ApiController]
    public class PatientsController : Controller
    {
        private readonly IPatientService _patientService;
        private readonly IDicomService _dicomService;
        public PatientsController(IPatientService patientService, IDicomService dicomService)
        {
            _patientService = patientService;
            _dicomService = dicomService;
        }

        [HttpPost]
        [Authorize(Roles = Roles.Admin)]
        public async Task<IActionResult> CreatePatient([FromBody] CreatePatientRequest request)
        {
            var patient = await _patientService.CreatePatientAsync(request);

            return Created(string.Empty, patient);
        }

        [HttpGet]
        [Authorize]
        public async Task<IActionResult> GetPatients([FromQuery] PageRequest request)
        {
            var response = await _patientService.GetPatientsAsync(request);

            return Ok(response);
        }

        [HttpGet("{id:int}")]
        [Authorize]
        public async Task<IActionResult> GetPatientById(int id)
        {
            var patient = await _patientService.GetPatientByIdAsync(id);

            return Ok(patient);
        }

        [HttpPut("{id:int}")]
        [Authorize(Roles = Roles.Admin)]
        public async Task<IActionResult> UpdatePatient(int id,[FromBody] UpdatePatientRequest request)
        {
            var patient = await _patientService.UpdatePatientAsync(id, request);

            return Ok(patient);
        }

        [HttpDelete("{id:int}")]
        [Authorize(Roles = Roles.Admin)]
        public async Task<IActionResult> DeletePatient(int id)
        {
            await _patientService.DeletePatientAsync(id);

            return NoContent();
        }

        [HttpGet("genders")]
        [Authorize(Roles = Roles.Admin)]
        public async Task<IActionResult> GetGenders()
        {
            var genders = await _patientService.GetGendersAsync();

            return Ok(genders);
        }

        [HttpGet("blood-groups")]
        [Authorize(Roles = Roles.Admin)]
        public async Task<IActionResult> GetBloodGroups()
        {
            var bloodGroups = await _patientService.GetBloodGroupsAsync();

            return Ok(bloodGroups);
        }

        [HttpGet("{patientId}/dicom-summary")]
        [Authorize]
        public async Task<IActionResult> GetDicomSummary(int patientId)
        {
            var response = await _dicomService
                .GetPatientDicomSummaryAsync(patientId);

            return Ok(response);
        }

        [HttpGet("{patientId}/dicom-uploads")]
        [Authorize]
        public async Task<IActionResult> GetDicomUploadHistory(int patientId,
            [FromQuery] PageRequest request,
            [FromQuery] SortOrder sortOrder = SortOrder.Newest)
        {
            var response = await _dicomService.GetDicomUploadHistoryAsync(patientId,
                request,
                sortOrder);

            return Ok(response);
        }

        [HttpGet("{patientId}/dicom-uploads/{uploadGroupId}/files")]
        [Authorize]
        public async Task<IActionResult> GetDicomUploadGroupFiles(int patientId,int uploadGroupId)
        {
            var response = await _dicomService.GetImagesByUploadGroupIdAsync(patientId,uploadGroupId);

            return Ok(response);
        }
    }
}
