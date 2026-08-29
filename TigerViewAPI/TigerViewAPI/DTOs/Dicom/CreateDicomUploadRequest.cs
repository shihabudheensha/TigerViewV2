namespace TigerViewAPI.DTOs.Dicom
{
    public class CreateDicomUploadRequest
    {
        public int PatientId { get; set; }
        public int TotalFiles { get; set; }
    }
}
