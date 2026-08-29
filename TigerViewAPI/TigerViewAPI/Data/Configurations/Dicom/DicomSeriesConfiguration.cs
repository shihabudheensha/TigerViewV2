using Microsoft.EntityFrameworkCore;
using Microsoft.EntityFrameworkCore.Metadata.Builders;
using TigerViewAPI.Entities.Dicom;

namespace TigerViewAPI.Data.Configurations.Dicom
{
    public class DicomSeriesConfiguration : IEntityTypeConfiguration<DicomSeries>
    {
        public void Configure(EntityTypeBuilder<DicomSeries> builder)
        {
            builder.ToTable("dicom_series");

            builder.HasKey(x => x.Id);

            builder.Property(x => x.SeriesInstanceUid)
                .HasColumnName("series_instance_uid")
                .HasMaxLength(64)
                .IsRequired();

            builder.HasIndex(x => x.SeriesInstanceUid)
                .IsUnique();

            builder.Property(x => x.StudyId)
                .HasColumnName("study_id")
                .IsRequired();

            builder.Property(x => x.SeriesNumber)
                .HasColumnName("series_number");

            builder.Property(x => x.SeriesDescription)
                .HasColumnName("series_description")
                .HasMaxLength(255);

            builder.HasMany(x => x.Images)
                .WithOne(x => x.Series)
                .HasForeignKey(x => x.SeriesId)
                .OnDelete(DeleteBehavior.Cascade);

        }
    }
}
