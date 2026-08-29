using Microsoft.AspNetCore.Identity;
using Microsoft.EntityFrameworkCore;
using TigerViewAPI.Common.Constants;
using TigerViewAPI.Data;
using TigerViewAPI.Entities.Patients;
using TigerViewAPI.Entities.Users;

namespace TigerViewAPI.Seeders
{
    public class DatabaseSeeder
    {
        private readonly ApplicationDbContext _context;
        public DatabaseSeeder(ApplicationDbContext context)
        {
            _context = context;
        }

        public async Task SeedAsync()
        {
            await SeedRolesAsync();
            await SeedAdminUserAsync();
            await SeedGenderAsync();
            await SeedBloodGroupsAsync();
            await SeedPatientCodeSequenceAsync();

            await CommitAsync();

        }
        private async Task SeedRolesAsync()
        {
            if (!await _context.Roles.AnyAsync())
            {
                var utcNow = DateTime.UtcNow;

                var roles = new List<Role>
                {

                    new Role()
                    {
                        Id = 1,
                        Name  = Roles.Admin,
                        Description = "System Administrator",
                        CreatedOn = utcNow,
                    },
                    new Role()
                    {
                        Id = 2,
                        Name  = Roles.XRayTechnician,
                        Description = "X-ray Technician",
                        CreatedOn = utcNow,
                    },
                };

                await _context.Roles.AddRangeAsync(roles);
                
            }
        }
        private async Task SeedAdminUserAsync()
        {
            if (await _context.Users.AnyAsync(x=>x.Email == DefaultAdmin.Email))
            {
                return;
            }

            var utcNow = DateTime.UtcNow;

            var superAdmin = new User()
            {
                Id = 1,
                RoleId = RoleIds.Admin,
                FirstName = DefaultAdmin.FirstName,
                LastName = DefaultAdmin.LastName,
                Email = DefaultAdmin.Email,
                CreatedOn = utcNow,
                CreatedBy = null,
                IsDeleted = false,
            };

            var passwordHasher = new PasswordHasher<User>();
            superAdmin.PasswordHash = passwordHasher.HashPassword(superAdmin, DefaultAdmin.Password);

            await _context.AddAsync(superAdmin);
            
        }
        private async Task SeedGenderAsync()
        {
            if (await _context.Genders.AnyAsync())
                return;

            var genders = new List<Gender> {
             new Gender { Name = "Male" },
             new Gender { Name = "Female" },
             new Gender { Name = "Other" }

            };

            await _context.Genders.AddRangeAsync(genders);
            
        }
        private async Task SeedBloodGroupsAsync()
        {
            if (await _context.BloodGroups.AnyAsync())
                return;

            var bloodGroups = new List<BloodGroup>
            {
                new BloodGroup { Name = "A+" },
                new BloodGroup { Name = "A-" },
                new BloodGroup { Name = "B+" },
                new BloodGroup { Name = "B-" },
                new BloodGroup { Name = "AB+" },
                new BloodGroup { Name = "AB-" },
                new BloodGroup { Name = "O+" },
                new BloodGroup { Name = "O-" }
            };

            await _context.BloodGroups.AddRangeAsync(bloodGroups);
        }
        private async Task SeedPatientCodeSequenceAsync()
        {
            if (await _context.PatientCodeSequences.AnyAsync())
                return;

            var sequence = new PatientCodeSequence
            {
                Id = 1,
                NextNumber = 1001
            };

            await _context.PatientCodeSequences.AddAsync(sequence);
        }
        private async Task CommitAsync()
        {
            await _context.SaveChangesAsync();
        }
    }
}
