namespace TigerViewAPI.DTOs.Dicom
{
    public class SendDicomToPacsRequest
    {
        public int PacsServerId { get; set; }

        public List<int> DicomImageIds { get; set; } = [];
    }
}
