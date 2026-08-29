namespace TigerViewAPI.Entities.Dicom
{
    public class DicomSeries
    {
        public int Id { get; set; }

        public string SeriesInstanceUid { get; set; } = null!;

        public int StudyId { get; set; }

        public int? SeriesNumber { get; set; }

        public string? SeriesDescription { get; set; }
        public DicomStudy Study { get; set; } = null!;

        public ICollection<DicomImage> Images { get; set; }
            = new List<DicomImage>();
    }
}
