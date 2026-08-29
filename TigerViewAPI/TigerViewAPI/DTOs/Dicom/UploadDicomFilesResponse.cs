namespace TigerViewAPI.DTOs.Dicom
{
    public class UploadDicomFilesResponse
    {
        public int UploadGroupId { get; set; }

        public List<DicomFileUploadResult> Files { get; set; } = new();
    }
}
