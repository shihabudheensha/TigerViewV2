using Microsoft.EntityFrameworkCore;
using TigerViewAPI.Common.Constants;
using TigerViewAPI.Data;
using TigerViewAPI.Entities.Dicom;
using TigerViewAPI.Repositories.Interfaces;

namespace TigerViewAPI.Repositories
{
    public class DicomPacsJobRepository : IDicomPacsJobRepository
    {
        private readonly ApplicationDbContext _context;

        public DicomPacsJobRepository(ApplicationDbContext context)
        {
            _context = context;
        }

        public async Task AddAsync(DicomPacsJob job)
        {
            await _context.DicomPacsJobs.AddAsync(job);
        }
        public async Task AddRangeAsync(List<DicomPacsJob> jobs)
        {
            await _context.DicomPacsJobs.AddRangeAsync(jobs);
        }
        public async Task<DicomPacsJob?> GetNextPendingJobAsync(DateTimeOffset now)
        {
            return await _context.DicomPacsJobs
                .Include(x => x.DicomImage)
                .Include(x => x.PacsServerConfig)
                .Where(x => x.Status == DicomPacsJobStatus.Pending &&
                    (x.NextRetryAt == null || x.NextRetryAt <= now))
                .OrderBy(x => x.CreatedAt)
                .FirstOrDefaultAsync();
        }
        public async Task MarkProcessingAsync(DicomPacsJob job,DateTimeOffset startedAt)
        {
            job.Status = DicomPacsJobStatus.Processing;
            job.StartedAt = startedAt;

            await _context.SaveChangesAsync();
        }
        public async Task MarkSentAsync(DicomPacsJob job,DateTimeOffset completedAt)
        {
            job.Status = DicomPacsJobStatus.Sent;
            job.CompletedAt = completedAt;

            await _context.SaveChangesAsync();
        }
        public async Task ScheduleRetryAsync(DicomPacsJob job,DateTimeOffset nextRetryAt,string error)
        {
            job.Status = DicomPacsJobStatus.Pending;
            job.AttemptCount++;
            job.NextRetryAt = nextRetryAt;
            job.LastError = error;

            await _context.SaveChangesAsync();
        }
        public async Task MarkFailedAsync(DicomPacsJob job,string error)
        {
            job.Status = DicomPacsJobStatus.Failed;
            job.AttemptCount++;
            job.LastError = error;

            await _context.SaveChangesAsync();
        }
        public async Task<List<DicomPacsJob>> GetByImageIdsAndPacsServerAsync(List<int> dicomImageIds,
            int pacsServerId)
        {
            return await _context.DicomPacsJobs
                .Where(x => dicomImageIds.Contains(x.DicomImageId) && 
                x.PacsServerConfigId == pacsServerId).ToListAsync();
        }
        
        public async Task SaveChangesAsync()
        {
            await _context.SaveChangesAsync();
        }
    }
}
