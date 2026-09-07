namespace TigerViewAPI.DTOs.Dicom
{
    public class SendDicomToPacsResponse
    {
        public int TotalSelected { get; set; }

        public int JobsCreated { get; set; }

        public int Retried { get; set; }

        public int AlreadySent { get; set; }

        public int AlreadyQueued { get; set; }

        public int NotFound { get; set; }

        public List<int> QueuedImageIds { get; set; } = [];

        public List<int> RetriedImageIds { get; set; } = [];

        public List<int> AlreadySentImageIds { get; set; } = [];

        public List<int> AlreadyQueuedImageIds { get; set; } = [];

        public List<int> NotFoundImageIds { get; set; } = [];
    }
}
