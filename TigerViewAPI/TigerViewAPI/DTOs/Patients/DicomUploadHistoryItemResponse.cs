namespace TigerViewAPI.DTOs.Patients
{
    public class DicomUploadHistoryItemResponse
    {
        public int UploadGroupId { get; set; }

        public DateTimeOffset UploadedAt { get; set; }

        public required string UploadedBy { get; set; }

        public int SuccessfulFiles { get; set; }
    }
}
