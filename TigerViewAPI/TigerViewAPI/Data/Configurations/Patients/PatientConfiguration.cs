using Microsoft.EntityFrameworkCore;
using Microsoft.EntityFrameworkCore.Metadata.Builders;
using TigerViewAPI.Entities.Patients;
using TigerViewAPI.Entities.Users;

namespace TigerViewAPI.Data.Configurations.Patients
{
    public class PatientConfiguration : IEntityTypeConfiguration<Patient>
    {
        public void Configure(EntityTypeBuilder<Patient> builder)
        {
            builder.ToTable("patients");

            builder.HasKey(x => x.Id);

            builder.Property(x => x.Id)
                .HasColumnName("id");

            builder.Property(x => x.PatientCode)
                .HasColumnName("patient_code")
                .HasMaxLength(20)
                .IsRequired();

            builder.HasIndex(x => x.PatientCode)
                .IsUnique();

            builder.Property(x => x.FirstName)
                .HasColumnName("first_name")
                .HasMaxLength(100)
                .IsRequired();

            builder.Property(x => x.LastName)
                .HasColumnName("last_name")
                .HasMaxLength(100)
                .IsRequired();

            builder.Property(x => x.GenderId)
                .HasColumnName("gender_id")
                .IsRequired();

            builder.Property(x => x.DateOfBirth)
                .HasColumnName("date_of_birth")
                .HasColumnType("date")
                .IsRequired();

            builder.Property(x => x.MobileNo)
                .HasColumnName("mobile_no")
                .HasMaxLength(20)
                .IsRequired(false);

            builder.Property(x => x.BloodGroupId)
                .HasColumnName("blood_group_id")
                .IsRequired(false);

            builder.Property(x => x.Address)
                .HasColumnName("address")
                .HasMaxLength(500)
                .IsRequired(false);

            builder.Property(x => x.CreatedOn)
                .HasColumnName("created_on")
                .IsRequired();

            builder.Property(x => x.CreatedBy)
                .HasColumnName("created_by")
                .IsRequired();

            builder.Property(x => x.ModifiedOn)
                .HasColumnName("modified_on")
                .IsRequired(false);

            builder.Property(x => x.ModifiedBy)
                .HasColumnName("modified_by")
                .IsRequired(false);

            builder.Property(x => x.IsDeleted)
                .HasColumnName("is_deleted")
                .HasDefaultValue(false)
                .IsRequired();

            builder.Property(x => x.DeletedOn)
                .HasColumnName("deleted_on")
                .IsRequired(false);

            builder.Property(x => x.DeletedBy)
                .HasColumnName("deleted_by")
                .IsRequired(false);

            builder.HasOne(x => x.Gender)
              .WithMany()
              .HasForeignKey(x => x.GenderId)
              .OnDelete(DeleteBehavior.Restrict);

            builder.HasOne(x => x.BloodGroup)
             .WithMany()
             .HasForeignKey(x => x.BloodGroupId)
             .OnDelete(DeleteBehavior.Restrict);

            builder.HasOne<User>()
                .WithMany()
                .HasForeignKey(x => x.CreatedBy)
                .OnDelete(DeleteBehavior.Restrict);

            builder.HasOne<User>()
                .WithMany()
                .HasForeignKey(x => x.ModifiedBy)
                .OnDelete(DeleteBehavior.Restrict);

            builder.HasOne<User>()
                .WithMany()
                .HasForeignKey(x => x.DeletedBy)
                .OnDelete(DeleteBehavior.Restrict);
        }
    }
}
