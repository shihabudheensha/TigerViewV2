namespace TigerViewAPI.Entities.Dicom
{
    public class DicomImage
    {
        public int Id { get; set; }

        public string SopInstanceUid { get; set; } = null!;

        public int SeriesId { get; set; }

        public int GroupId { get; set; }

        public string FileName { get; set; } = null!;

        public string FilePath { get; set; } = null!;

        public string? ThumbnailPath { get; set; }
        public DicomSeries Series { get; set; } = null!;
    }
}
