namespace TigerViewAPI.DTOs.Dicom
{
    public class DicomFileResponse
    {
        public required Stream Stream { get; set; }

        public required string FileName { get; set; }
    }
}
