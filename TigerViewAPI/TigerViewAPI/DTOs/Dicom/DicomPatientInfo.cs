namespace TigerViewAPI.DTOs.Dicom
{
    public class DicomPatientInfo
    {
        public string PatientId { get; set; } = null!;

        public string PatientName { get; set; } = null!;

        public DateOnly DateOfBirth { get; set; }

    }
}
