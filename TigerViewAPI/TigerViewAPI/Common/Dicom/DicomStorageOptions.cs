namespace TigerViewAPI.Common.Dicom
{
    public class DicomStorageOptions
    {
        public string RootPath { get; set; } = string.Empty;
        public long MaxRequestSize { get; set; }
    }
}
