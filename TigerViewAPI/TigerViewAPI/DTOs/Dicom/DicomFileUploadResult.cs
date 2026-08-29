using TigerViewAPI.Common.Constants;

namespace TigerViewAPI.DTOs.Dicom
{
    public class DicomFileUploadResult
    {
        public string FileName { get; set; } = null!;

        public required DicomFileUploadStatus Status { get; set; }

        public string? Reason { get; set; }
    }
}
