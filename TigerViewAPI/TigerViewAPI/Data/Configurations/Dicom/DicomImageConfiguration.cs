using Microsoft.EntityFrameworkCore;
using Microsoft.EntityFrameworkCore.Metadata.Builders;
using TigerViewAPI.Entities.Dicom;

namespace TigerViewAPI.Data.Configurations.Dicom
{
    public class DicomImageConfiguration : IEntityTypeConfiguration<DicomImage>
    {
        public void Configure(EntityTypeBuilder<DicomImage> builder)
        {
            builder.ToTable("dicom_images");

            builder.HasKey(x => x.Id);

            builder.Property(x => x.SopInstanceUid)
                .HasColumnName("sop_instance_uid")
                .HasMaxLength(64)
                .IsRequired();

            builder.HasIndex(x => x.SopInstanceUid)
                .IsUnique();

            builder.Property(x => x.SeriesId)
                .HasColumnName("series_id")
                .IsRequired();

            builder.Property(x => x.GroupId)
                .HasColumnName("group_id")
                .IsRequired();

            builder.Property(x => x.FileName)
                .HasColumnName("file_name")
                .HasMaxLength(255)
                .IsRequired();

            builder.Property(x => x.FilePath)
                .HasColumnName("file_path")
                .HasMaxLength(500)
                .IsRequired();

            builder.Property(x => x.ThumbnailPath)
                .HasColumnName("thumbnail_path")
                .HasMaxLength(500);

            builder.HasOne<DicomUploadGroup>()
                .WithMany()
                .HasForeignKey(x => x.GroupId)
                .OnDelete(DeleteBehavior.Restrict);
        }
    }
}
