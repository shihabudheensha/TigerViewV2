using Microsoft.EntityFrameworkCore;
using Microsoft.EntityFrameworkCore.Storage;
using TigerViewAPI.Common.Constants;
using TigerViewAPI.Data;
using TigerViewAPI.DTOs.Common;
using TigerViewAPI.DTOs.Dicom;
using TigerViewAPI.DTOs.Patients;
using TigerViewAPI.Entities.Dicom;
using TigerViewAPI.Entities.Patients;
using TigerViewAPI.Repositories.Interfaces;

namespace TigerViewAPI.Repositories
{
    public class DicomRepository : IDicomRepository
    {
        private readonly ApplicationDbContext _context;

        public DicomRepository(ApplicationDbContext context)
        {
            _context = context;
        }

        public async Task AddUploadGroupAsync(DicomUploadGroup uploadGroup)
        {
            await _context.DicomUploadGroups.AddAsync(uploadGroup);
        }
        public async Task<DicomUploadGroup?> GetUploadGroupByIdAsync(int id)
        {
            return await _context.DicomUploadGroups
                .FirstOrDefaultAsync(x => x.Id == id);
        }

        public async Task<DicomStudy?> GetStudyByUidAsync(string studyInstanceUid)
        {
            return await _context.DicomStudies
                .SingleOrDefaultAsync(x => x.StudyInstanceUid == studyInstanceUid);
        }
        public async Task<DicomSeries?> GetSeriesByUidAsync(string seriesInstanceUid)
        {
            return await _context.DicomSeries
                .SingleOrDefaultAsync(x => x.SeriesInstanceUid == seriesInstanceUid);
        }
        public async Task<bool> ImageExistsBySopUidAsync(string sopInstanceUid)
        {
            return await _context.DicomImages
                .AnyAsync(x =>x.SopInstanceUid == sopInstanceUid);
        }
        public async Task AddStudyAsync(DicomStudy study)
        {
            await _context.DicomStudies.AddAsync(study);
        }
        public async Task AddSeriesAsync(DicomSeries series)
        {
            await _context.DicomSeries.AddAsync(series);
        }
        public async Task AddImageAsync(DicomImage image)
        {
            await _context.DicomImages.AddAsync(image);
        }
        public async Task<PatientDicomSummaryResponse>GetPatientDicomSummaryAsync(int patientId)
        {
            var summary = await _context.DicomUploadGroups
                .Where(x => x.PatientId == patientId && x.SuccessfulFiles > 0)
                .GroupBy(x => x.PatientId)
                .Select(g => new PatientDicomSummaryResponse
                {
                    TotalUploads = g.Count(),
                    TotalImages = g.Sum(x => x.SuccessfulFiles),
                    FirstUploadAt = g.Min(x => x.UploadedAt),
                    LastUploadAt = g.Max(x => x.UploadedAt)
                })
                .FirstOrDefaultAsync();

            return summary ?? new PatientDicomSummaryResponse();
        }
        public async Task<PagedResult<DicomUploadHistoryItemResponse>> GetDicomUploadHistoryAsync(
            int patientId,
            PageRequest request,
            SortOrder sortOrder)
        {
            var query = _context.DicomUploadGroups
                .Where(x => x.PatientId == patientId && x.SuccessfulFiles > 0);

            var totalCount = await query.CountAsync();

            query = sortOrder == SortOrder.Newest ? query.OrderByDescending(x => x.UploadedAt)
                  .ThenByDescending(x => x.Id) : query.OrderBy(x => x.UploadedAt)
                  .ThenBy(x => x.Id);

            var uploadGroups = await query
                .Skip((request.PageNumber - 1) * request.PageSize)
                .Take(request.PageSize)
                .Select(x => new DicomUploadHistoryItemResponse
                {
                    UploadGroupId = x.Id,
                    UploadedAt = x.UploadedAt,
                    UploadedBy = x.UploadedByUser.FirstName + " " + x.UploadedByUser.LastName,
                    SuccessfulFiles = x.SuccessfulFiles
                })
                .ToListAsync();

            return new PagedResult<DicomUploadHistoryItemResponse>
            {
                TotalCount = totalCount,
                Items = uploadGroups
            };
        }
        public async Task<List<DicomImageListResponse>> GetImagesByUploadGroupIdAsync(int uploadGroupId)
        {
            var images = await _context.DicomImages
                .AsNoTracking()
                .Where(x => x.GroupId == uploadGroupId)
                .Select(x => new DicomImageListResponse
                {
                    Id = x.Id,
                    SopInstanceUid = x.SopInstanceUid,
                    FileName = x.FileName,
                    ThumbnailPath = x.ThumbnailPath,
                    SeriesId = x.SeriesId,
                    SeriesName = x.Series.SeriesDescription,
                    SeriesNumber = x.Series.SeriesNumber
                })
                .ToListAsync();

            return images;
        }
        public async Task<DicomImage?> GetImageByIdAsync(int imageId)
        {
            return await _context.DicomImages
                .AsNoTracking()
                .SingleOrDefaultAsync(x => x.Id == imageId);
        }
        public async Task<List<DicomImage>> GetByIdsAsync(List<int> ids)
        {
            return await _context.DicomImages
                .Where(x => ids.Contains(x.Id))
                .ToListAsync();
        }
        public async Task<IDbContextTransaction> BeginTransactionAsync()
        {
            return await _context.Database.BeginTransactionAsync();
        }
        public async Task SaveChangesAsync()
        {
            await _context.SaveChangesAsync();
        }
    }
}
