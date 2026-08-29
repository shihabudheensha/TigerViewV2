using Microsoft.EntityFrameworkCore;
using TigerViewAPI.Data;
using TigerViewAPI.DTOs.Common;
using TigerViewAPI.DTOs.Patients;
using TigerViewAPI.Entities.Patients;
using TigerViewAPI.Repositories.Interfaces;

namespace TigerViewAPI.Repositories
{
    public class PatientRepository : IPatientRepository
    {
        private readonly ApplicationDbContext _context;

        public PatientRepository(ApplicationDbContext context)
        {
            _context = context;
        }

        public async Task<Gender?> GetGenderByIdAsync(int genderId)
        {
            return await _context.Genders
                .SingleOrDefaultAsync(x => x.Id == genderId);
        }

        public async Task<BloodGroup?> GetBloodGroupByIdAsync(int bloodGroupId)
        {
            return await _context.BloodGroups
                .SingleOrDefaultAsync(x => x.Id == bloodGroupId);
        }

        public async Task AddAsync(Patient patient)
        {
            await using var transaction = await _context.Database
                .BeginTransactionAsync();

            try
            {
                var sequence = await _context.PatientCodeSequences
                    .FromSqlRaw("""
                        SELECT *
                        FROM patient_code_sequences
                        WHERE id = 1
                        FOR UPDATE
                        """)
                    .SingleAsync();

                var nextNumber = sequence.NextNumber;

                patient.PatientCode = $"PAT-{nextNumber}";

                sequence.NextNumber++;

                await _context.Patients.AddAsync(patient);

                await _context.SaveChangesAsync();

                await transaction.CommitAsync();
            }
            catch
            {
                await transaction.RollbackAsync();
                throw;
            }
        }

        public async Task<PagedResult<PatientListResponse>> GetPatientAsync(PageRequest request)
        {
            var query = _context.Patients
                .AsNoTracking()
                .Include(x => x.Gender)
                .Include(x => x.BloodGroup)
                .Where(x => !x.IsDeleted);

            if (!string.IsNullOrWhiteSpace(request.Search))
            {
                var search = request.Search.Trim();

                query = query.Where(x =>
                    x.FirstName.Contains(search) ||
                    x.LastName.Contains(search) ||
                    x.PatientCode.Contains(search) ||
                    (x.MobileNo != null && x.MobileNo.Contains(search)) ||
                    (x.FirstName + " " + x.LastName).Contains(search));
            }

            var totalCount = await query.CountAsync();

            var patients = await query
                .OrderByDescending(x => x.Id)
                .Skip((request.PageNumber - 1) * request.PageSize)
                .Take(request.PageSize)
                .Select(x => new PatientListResponse
                {
                    Id = x.Id,
                    PatientCode = x.PatientCode,
                    FirstName = x.FirstName,
                    LastName = x.LastName,
                    GenderId = x.GenderId,
                    GenderName = x.Gender.Name,
                    DateOfBirth = x.DateOfBirth,
                    MobileNo = x.MobileNo,
                    BloodGroupId = x.BloodGroupId,
                    BloodGroupName = x.BloodGroup != null ? x.BloodGroup.Name: null,
                    Address = x.Address,
                    CreatedOn = x.CreatedOn,
                    NumberOfStudies = x.DicomStudies.Count()
                })
                .ToListAsync();

            return new PagedResult<PatientListResponse>
            {
                TotalCount = totalCount,
                Items = patients
            };
        }
        public async Task<Patient?> GetByIdAsync(int id)
        {
            return await _context.Patients
                .AsNoTracking()
                .Include(x => x.Gender)
                .Include(x => x.BloodGroup)
                .FirstOrDefaultAsync(x => x.Id == id && !x.IsDeleted);
        }
        public async Task<Patient?> GetByIdForUpdateAsync(int id)
        {
            return await _context.Patients
                .Include(x => x.Gender)
                .Include(x => x.BloodGroup)
                .FirstOrDefaultAsync(x =>
                    x.Id == id &&
                    !x.IsDeleted);
        }
        public async Task<List<Gender>> GetGendersAsync()
        {
            return await _context.Genders
                .AsNoTracking()
                .OrderBy(x => x.Id)
                .ToListAsync();
        }
        public async Task<List<BloodGroup>> GetBloodGroupsAsync()
        {
            return await _context.BloodGroups
                .AsNoTracking()
                .OrderBy(x => x.Id)
                .ToListAsync();
        }
        public async Task SaveChangesAsync()
        {
            await _context.SaveChangesAsync();
        }
    }
}
