using TigerViewAPI.DTOs.Common;
using TigerViewAPI.DTOs.Patients;
using TigerViewAPI.Entities.Patients;

namespace TigerViewAPI.Repositories.Interfaces
{
    public interface IPatientRepository
    {
        Task<Gender?> GetGenderByIdAsync(int genderId);

        Task<BloodGroup?> GetBloodGroupByIdAsync(int bloodGroupId);

        Task AddAsync(Patient patient);

        Task<PagedResult<PatientListResponse>> GetPatientAsync(PageRequest request);

        Task<Patient?> GetByIdAsync(int id);

        Task<Patient?> GetByIdForUpdateAsync(int id);

        Task<List<Gender>> GetGendersAsync();
        Task<List<BloodGroup>> GetBloodGroupsAsync();
        Task SaveChangesAsync();
    }
}
