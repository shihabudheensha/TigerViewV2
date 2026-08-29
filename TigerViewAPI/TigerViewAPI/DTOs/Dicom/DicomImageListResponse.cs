namespace TigerViewAPI.DTOs.Dicom
{
    public class DicomImageListResponse
    {
        public int Id { get; set; }

        public required string SopInstanceUid { get; set; }

        public required string FileName { get; set; }

        public string? ThumbnailPath { get; set; }

        public int SeriesId { get; set; }

        public string? SeriesName { get; set; }

        public int? SeriesNumber { get; set; }
    }
}
