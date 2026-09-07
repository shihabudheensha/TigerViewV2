using Microsoft.EntityFrameworkCore.Storage;
using TigerViewAPI.Common.Constants;
using TigerViewAPI.DTOs.Common;
using TigerViewAPI.DTOs.Dicom;
using TigerViewAPI.DTOs.Patients;
using TigerViewAPI.Entities.Dicom;

namespace TigerViewAPI.Repositories.Interfaces
{
    public interface IDicomRepository
    {
        Task AddUploadGroupAsync(DicomUploadGroup uploadGroup);
        Task<DicomUploadGroup?> GetUploadGroupByIdAsync(int id);
        Task<DicomStudy?> GetStudyByUidAsync(string studyInstanceUid);

        Task<DicomSeries?> GetSeriesByUidAsync(string seriesInstanceUid);

        Task<bool> ImageExistsBySopUidAsync(string sopInstanceUid);
        Task AddStudyAsync(DicomStudy study);
        Task AddSeriesAsync(DicomSeries series);
        Task AddImageAsync(DicomImage image);
        Task<IDbContextTransaction> BeginTransactionAsync();
        Task<PatientDicomSummaryResponse> GetPatientDicomSummaryAsync(int patientId);
        Task<PagedResult<DicomUploadHistoryItemResponse>>GetDicomUploadHistoryAsync(int patientId,
        PageRequest request,
        SortOrder sortOrder);

        Task<List<DicomImageListResponse>> GetImagesByUploadGroupIdAsync(int uploadGroupId);
        Task<DicomImage?> GetImageByIdAsync(int imageId);
        Task<List<DicomImage>> GetByIdsAsync(List<int> ids);
        Task SaveChangesAsync();
    }
}
