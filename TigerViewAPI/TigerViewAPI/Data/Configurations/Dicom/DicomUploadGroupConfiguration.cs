using Microsoft.EntityFrameworkCore;
using Microsoft.EntityFrameworkCore.Metadata.Builders;
using TigerViewAPI.Entities.Dicom;
using TigerViewAPI.Entities.Patients;
using TigerViewAPI.Entities.Users;

namespace TigerViewAPI.Data.Configurations.Dicom
{
    public class DicomUploadGroupConfiguration: IEntityTypeConfiguration<DicomUploadGroup>
    {
        public void Configure(EntityTypeBuilder<DicomUploadGroup> builder)
        {
            builder.ToTable("dicom_upload_groups");

            builder.HasKey(x => x.Id);

            builder.Property(x => x.Id)
                .HasColumnName("id");

            builder.Property(x => x.PatientId)
                .HasColumnName("patient_id")
                .IsRequired();

            builder.Property(x => x.UploadedAt)
                .HasColumnName("uploaded_at")
                .IsRequired();

            builder.Property(x => x.UploadedBy)
                .HasColumnName("uploaded_by")
                .IsRequired();

            builder.Property(x => x.TotalFiles)
                .HasColumnName("total_files")
                .IsRequired();

            builder.Property(x => x.SuccessfulFiles)
                .HasColumnName("successful_files")
                .IsRequired();

            builder.Property(x => x.FailedFiles)
                .HasColumnName("failed_files")
                .IsRequired();

            builder.HasOne<Patient>()
                .WithMany()
                .HasForeignKey(x => x.PatientId)
                .OnDelete(DeleteBehavior.Restrict);

            builder.HasOne(x => x.UploadedByUser)
                .WithMany()
                .HasForeignKey(x => x.UploadedBy)
                .OnDelete(DeleteBehavior.Restrict);
        }
    }
}
