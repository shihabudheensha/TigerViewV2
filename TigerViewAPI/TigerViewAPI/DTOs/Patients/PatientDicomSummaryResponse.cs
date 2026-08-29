namespace TigerViewAPI.DTOs.Patients
{
    public class PatientDicomSummaryResponse
    {
        public int TotalImages { get; set; }

        public int TotalUploads { get; set; }

        public DateTimeOffset? FirstUploadAt { get; set; }

        public DateTimeOffset? LastUploadAt { get; set; }
    }
}
