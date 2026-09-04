using TigerViewAPI.Common.Constants;
using TigerViewAPI.Entities.Pacs;

namespace TigerViewAPI.Entities.Dicom
{
    public class DicomPacsJob
    {
        public int Id { get; set; }

        public int DicomImageId { get; set; }
        public int PacsServerConfigId { get; set; }

        public DicomPacsJobStatus Status { get; set; }

        public int AttemptCount { get; set; }

        public DateTimeOffset? NextRetryAt { get; set; }

        public string? LastError { get; set; }

        public DateTimeOffset CreatedAt { get; set; }

        public DateTimeOffset? StartedAt { get; set; }

        public DateTimeOffset? CompletedAt { get; set; }

        public DicomImage DicomImage { get; set; } = null!;
        public PacsServerConfig PacsServerConfig { get; set; } = null!;
    }
}
