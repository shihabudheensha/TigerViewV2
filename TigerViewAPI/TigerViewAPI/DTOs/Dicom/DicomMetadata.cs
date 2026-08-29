namespace TigerViewAPI.DTOs.Dicom
{
    public class DicomMetadata
    {
        public string StudyInstanceUid { get; set; } = null!;

        public string SeriesInstanceUid { get; set; } = null!;

        public string SopInstanceUid { get; set; } = null!;

        public DateOnly? StudyDate { get; set; }

        public string? StudyDescription { get; set; }

        public int? SeriesNumber { get; set; }

        public string? SeriesDescription { get; set; }
    }
}
