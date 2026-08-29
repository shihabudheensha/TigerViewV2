namespace TigerViewAPI.Entities.Dicom
{
    public class DicomStudy
    {
        public int Id { get; set; }

        public string StudyInstanceUid { get; set; } = null!;

        public int PatientId { get; set; }

        public DateOnly? StudyDate { get; set; }

        public string? StudyDescription { get; set; }

        public ICollection<DicomSeries> Series { get; set; }
            = new List<DicomSeries>();
    }
}
