namespace TigerViewAPI.DTOs.Dicom
{
    public class UploadDicomFilesRequest
    {
        public List<IFormFile> Files { get; set; } = new();
    }
}
