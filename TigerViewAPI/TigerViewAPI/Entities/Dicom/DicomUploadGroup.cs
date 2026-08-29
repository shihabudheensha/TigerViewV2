using TigerViewAPI.Entities.Users;

namespace TigerViewAPI.Entities.Dicom
{
    public class DicomUploadGroup
    {
        public int Id { get; set; }

        public int PatientId { get; set; }

        public DateTimeOffset UploadedAt { get; set; }

        public int UploadedBy { get; set; }
        public User UploadedByUser { get; set; } = null!;

        public int TotalFiles { get; set; }

        public int SuccessfulFiles { get; set; }

        public int FailedFiles { get; set; }

    }
}
