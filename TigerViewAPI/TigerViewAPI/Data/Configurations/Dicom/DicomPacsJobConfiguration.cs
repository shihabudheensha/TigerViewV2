using Microsoft.EntityFrameworkCore;
using Microsoft.EntityFrameworkCore.Metadata.Builders;
using TigerViewAPI.Entities.Dicom;

namespace TigerViewAPI.Data.Configurations.Dicom
{
    public class DicomPacsJobConfiguration : IEntityTypeConfiguration<DicomPacsJob>
    {
        public void Configure(EntityTypeBuilder<DicomPacsJob> builder)
        {
            builder.ToTable("dicom_pacs_jobs");

            builder.HasKey(x => x.Id);

            builder.Property(x => x.DicomImageId)
                .HasColumnName("dicom_image_id")
                .IsRequired();

            builder.Property(x => x.PacsServerConfigId)
                .HasColumnName("pacs_server_config_id")
                .IsRequired();

            builder.Property(x => x.Status)
                .HasColumnName("status")
                .HasConversion<string>()
                .HasMaxLength(20)
                .IsRequired();

            builder.Property(x => x.AttemptCount)
                .HasColumnName("attempt_count")
                .HasDefaultValue(0)
                .IsRequired();

            builder.Property(x => x.NextRetryAt)
                .HasColumnName("next_retry_at")
                .IsRequired(false);

            builder.Property(x => x.LastError)
                .HasColumnName("last_error")
                .IsRequired(false);

            builder.Property(x => x.CreatedAt)
                .HasColumnName("created_at")
                .IsRequired();

            builder.Property(x => x.StartedAt)
                .HasColumnName("started_at")
                .IsRequired(false);

            builder.Property(x => x.CompletedAt)
                .HasColumnName("completed_at")
                .IsRequired(false);

            builder.HasIndex(x => new { x.DicomImageId,x.PacsServerConfigId})
                .IsUnique();

            // Used when looking for jobs to process
            builder.HasIndex(x => new
            {
                x.Status,
                x.NextRetryAt
            });

            builder.HasOne(x => x.DicomImage)
                .WithOne()
                .HasForeignKey<DicomPacsJob>(x => x.DicomImageId)
                .OnDelete(DeleteBehavior.Cascade);

            builder.HasOne(x => x.PacsServerConfig)
                .WithMany()
                .HasForeignKey(x => x.PacsServerConfigId)
                .OnDelete(DeleteBehavior.Restrict);
        }
    }
}
