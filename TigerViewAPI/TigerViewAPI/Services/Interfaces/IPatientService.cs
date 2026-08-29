using TigerViewAPI.DTOs.Common;
using TigerViewAPI.DTOs.Patients;

namespace TigerViewAPI.Services.Interfaces
{
    public interface IPatientService
    {
        Task<PatientResponse> CreatePatientAsync(CreatePatientRequest request);
        Task<PagedResponse<PatientListResponse>> GetPatientsAsync(PageRequest request);
        Task<PatientResponse> GetPatientByIdAsync(int id);
        Task<PatientResponse> UpdatePatientAsync(int id,UpdatePatientRequest request);
        Task<List<GenderResponse>> GetGendersAsync();
        Task<List<BloodGroupResponse>> GetBloodGroupsAsync();
        Task DeletePatientAsync(int id);
    }
}
