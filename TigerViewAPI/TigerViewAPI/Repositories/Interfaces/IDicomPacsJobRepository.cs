using TigerViewAPI.Entities.Dicom;

namespace TigerViewAPI.Repositories.Interfaces
{
    public interface IDicomPacsJobRepository
    {
        Task AddAsync(DicomPacsJob job);
        Task AddRangeAsync(List<DicomPacsJob> jobs);
        Task<DicomPacsJob?> GetNextPendingJobAsync(DateTimeOffset now);

        Task MarkProcessingAsync(DicomPacsJob job,DateTimeOffset startedAt);

        Task MarkSentAsync(DicomPacsJob job,DateTimeOffset completedAt);

        Task ScheduleRetryAsync(DicomPacsJob job,DateTimeOffset nextRetryAt,string error);

        Task MarkFailedAsync(DicomPacsJob job,string error);
        Task<List<DicomPacsJob>> GetByImageIdsAndPacsServerAsync(List<int> dicomImageIds,int pacsServerId);
        Task SaveChangesAsync();
    }
}
