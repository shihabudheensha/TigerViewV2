using FellowOakDicom;

namespace TigerViewAPI.DTOs.Dicom
{
    public class DicomParseResult
    {
        public bool IsValid { get; set; }

        public string? Error { get; set; }
        public DicomFile? DicomFile { get; set; }

        public DicomMetadata? Metadata { get; set; }
    }
}
