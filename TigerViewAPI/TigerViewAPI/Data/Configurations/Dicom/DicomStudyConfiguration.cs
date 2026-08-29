using Microsoft.EntityFrameworkCore;
using Microsoft.EntityFrameworkCore.Metadata.Builders;
using TigerViewAPI.Entities.Dicom;
using TigerViewAPI.Entities.Patients;

namespace TigerViewAPI.Data.Configurations.Dicom
{
    public class DicomStudyConfiguration : IEntityTypeConfiguration<DicomStudy>
    {
        public void Configure(EntityTypeBuilder<DicomStudy> builder)
        {
            builder.ToTable("dicom_studies");

            builder.HasKey(x => x.Id);

            builder.Property(x => x.StudyInstanceUid)
                .HasColumnName("study_instance_uid")
                .HasMaxLength(64)
                .IsRequired();

            builder.HasIndex(x => x.StudyInstanceUid)
                .IsUnique();

            builder.Property(x => x.PatientId)
                .HasColumnName("patient_id")
                .IsRequired();

            builder.Property(x => x.StudyDate)
                .HasColumnName("study_date");

            builder.Property(x => x.StudyDescription)
                .HasColumnName("study_description")
                .HasMaxLength(255);

            builder.HasOne<Patient>()
                .WithMany(x => x.DicomStudies)
                .HasForeignKey(x => x.PatientId)
                .OnDelete(DeleteBehavior.Restrict);

            builder.HasMany(x => x.Series)
                .WithOne(x => x.Study)
                .HasForeignKey(x => x.StudyId)
                .OnDelete(DeleteBehavior.Cascade);
        }
    }
}
