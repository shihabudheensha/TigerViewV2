using TigerViewAPI.Common.Exceptions;
using TigerViewAPI.DTOs.Common;
using TigerViewAPI.DTOs.Patients;
using TigerViewAPI.Entities.Patients;
using TigerViewAPI.Repositories;
using TigerViewAPI.Repositories.Interfaces;
using TigerViewAPI.Services.Interfaces;

namespace TigerViewAPI.Services
{
    public class PatientService : IPatientService
    {
        private readonly IPatientRepository _patientRepository;
        private readonly ICurrentUserService _currentUserService;
        public PatientService(IPatientRepository patientRepository,
            ICurrentUserService currentUserService)
        {
            _patientRepository = patientRepository;
            _currentUserService = currentUserService;
        }
        public async Task<PatientResponse> CreatePatientAsync(CreatePatientRequest request)
        {
            var userId = _currentUserService.UserId;

            if (userId is null)
                throw new UnauthorizedException("User is not authenticated.");

            var gender = await _patientRepository
                .GetGenderByIdAsync(request.GenderId);

            if (gender is null)
                throw new NotFoundException("Gender not found.");

            BloodGroup? bloodGroup = null;
            if (request.BloodGroupId.HasValue)
            {
                 bloodGroup =
                    await _patientRepository.GetBloodGroupByIdAsync(
                        request.BloodGroupId.Value);

                if (bloodGroup is null)
                    throw new NotFoundException("Blood group not found.");
            }

            var patient = new Patient
            {
                FirstName = request.FirstName.Trim(),
                LastName = request.LastName.Trim(),
                GenderId = request.GenderId,
                DateOfBirth = request.DateOfBirth,

                MobileNo = string.IsNullOrWhiteSpace(request.MobileNo)
                    ? null
                    : request.MobileNo.Trim(),

                BloodGroupId = request.BloodGroupId,

                Address = string.IsNullOrWhiteSpace(request.Address)
                    ? null
                    : request.Address.Trim(),

                CreatedOn = DateTimeOffset.UtcNow,
                CreatedBy = userId.Value,
                IsDeleted = false
            };

            await _patientRepository.AddAsync(patient);

            return new PatientResponse
            {
                Id = patient.Id,
                PatientCode = patient.PatientCode,
                FirstName = patient.FirstName,
                LastName = patient.LastName,
                GenderId = patient.GenderId,
                GenderName = gender.Name,
                DateOfBirth = patient.DateOfBirth,
                MobileNo = patient.MobileNo,
                BloodGroupId= patient.BloodGroupId,
                BloodGroupName = bloodGroup?.Name,
                Address = patient.Address,
                CreatedOn = patient.CreatedOn
            };
        }
        public async Task<PagedResponse<PatientListResponse>> GetPatientsAsync(PageRequest request)
        {
            var pagedPatients = await _patientRepository.GetPatientAsync(request);

            return new PagedResponse<PatientListResponse>
            {
                TotalCount = pagedPatients.TotalCount,
                PageNumber = request.PageNumber,
                PageSize = request.PageSize,
                Items = pagedPatients.Items
            };
        }
        public async Task<PatientResponse> GetPatientByIdAsync(int id)
        {
            var patient = await _patientRepository.GetByIdAsync(id);

            if (patient is null)
                throw new NotFoundException("Patient not found.");

            return new PatientResponse
            {
                Id = patient.Id,
                PatientCode = patient.PatientCode,
                FirstName = patient.FirstName,
                LastName = patient.LastName,
                GenderId = patient.GenderId,
                GenderName = patient.Gender.Name,
                DateOfBirth = patient.DateOfBirth,
                MobileNo = patient.MobileNo,
                BloodGroupId = patient.BloodGroupId,
                BloodGroupName = patient.BloodGroup?.Name,
                Address = patient.Address,
                CreatedOn = patient.CreatedOn
            };
        }

        public async Task<PatientResponse> UpdatePatientAsync(int id,UpdatePatientRequest request)
        {
            var userId = _currentUserService.UserId;

            if (userId is null)
                throw new UnauthorizedException("User is not authenticated.");

            var patient = await _patientRepository.GetByIdForUpdateAsync(id);

            if (patient is null)
                throw new NotFoundException("Patient not found.");

            var gender = await _patientRepository
                .GetGenderByIdAsync(request.GenderId);

            if (gender is null)
                throw new NotFoundException("Gender not found.");

            if (request.BloodGroupId.HasValue)
            {
                var bloodGroup = await _patientRepository
                    .GetBloodGroupByIdAsync(request.BloodGroupId.Value);

                if (bloodGroup is null)
                    throw new NotFoundException("Blood group not found.");
            }

            patient.FirstName = request.FirstName.Trim();

            patient.LastName = request.LastName.Trim();

            patient.GenderId = request.GenderId;

            patient.DateOfBirth = request.DateOfBirth;

            patient.MobileNo = string.IsNullOrWhiteSpace(request.MobileNo)
                ? null
                : request.MobileNo.Trim();

            patient.BloodGroupId = request.BloodGroupId;

            patient.Address = string.IsNullOrWhiteSpace(request.Address)
                ? null
                : request.Address.Trim();

            patient.ModifiedOn = DateTimeOffset.UtcNow;

            patient.ModifiedBy = userId.Value;

            await _patientRepository.SaveChangesAsync();

            return new PatientResponse
            {
                Id = patient.Id,
                PatientCode = patient.PatientCode,
                FirstName = patient.FirstName,
                LastName = patient.LastName,
                GenderId = patient.GenderId,
                GenderName = patient.Gender.Name,
                DateOfBirth = patient.DateOfBirth,
                MobileNo = patient.MobileNo,
                BloodGroupId = patient.BloodGroupId,
                BloodGroupName = patient.BloodGroup?.Name,
                Address = patient.Address,
                CreatedOn = patient.CreatedOn
            };
        }
        public async Task<List<GenderResponse>> GetGendersAsync()
        {
            var genders = await _patientRepository.GetGendersAsync();

            return genders.Select(x => new GenderResponse
            {
                Id = x.Id,
                Name = x.Name
            }).ToList();
        }
        public async Task<List<BloodGroupResponse>> GetBloodGroupsAsync()
        {
            var bloodGroups = await _patientRepository.GetBloodGroupsAsync();

            return bloodGroups.Select(x => new BloodGroupResponse
            {
                Id = x.Id,
                Name = x.Name
            }).ToList();
        }
        public async Task DeletePatientAsync(int id)
        {
            var userId = _currentUserService.UserId;

            if (userId is null)
                throw new UnauthorizedException("User is not authenticated.");

            var patient = await _patientRepository
                .GetByIdForUpdateAsync(id);

            if (patient is null)
                throw new NotFoundException("Patient not found.");

            patient.IsDeleted = true;
            patient.DeletedOn = DateTimeOffset.UtcNow;
            patient.DeletedBy = userId.Value;

            await _patientRepository.SaveChangesAsync();
        }
    }
}
