using Microsoft.EntityFrameworkCore;
using System.Security.Cryptography.X509Certificates;
using TigerViewAPI.Entities.Authentication;
using TigerViewAPI.Entities.Dicom;
using TigerViewAPI.Entities.Pacs;
using TigerViewAPI.Entities.Patients;
using TigerViewAPI.Entities.Users;

namespace TigerViewAPI.Data
{
    public class ApplicationDbContext : DbContext
    {
        public ApplicationDbContext(DbContextOptions<ApplicationDbContext> options) 
            : base(options)
        {
             
        }
        public DbSet<RefreshToken> RefreshTokens { get; set; }
        public DbSet<User> Users { get; set; }
        public DbSet<Role> Roles { get; set; }
        public DbSet<Gender> Genders { get; set; }
        public DbSet<BloodGroup> BloodGroups { get; set; }
        public DbSet<PatientCodeSequence> PatientCodeSequences { get; set; }
        public DbSet<Patient> Patients { get; set; }
        public DbSet<DicomUploadGroup> DicomUploadGroups { get; set; }
        public DbSet<DicomStudy> DicomStudies { get; set; }
        public DbSet<DicomSeries> DicomSeries { get; set; }
        public DbSet<DicomImage> DicomImages { get; set; }
        public DbSet<DicomPacsJob> DicomPacsJobs { get; set; }
        public DbSet<PacsServerConfig> PacsServerConfigs { get; set; }
        protected override void OnModelCreating(ModelBuilder modelBuilder)
        {
            base.OnModelCreating(modelBuilder);

            modelBuilder.ApplyConfigurationsFromAssembly(typeof(ApplicationDbContext).Assembly);
        }

    }
}
