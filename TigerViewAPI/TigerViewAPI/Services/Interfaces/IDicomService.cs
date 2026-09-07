using TigerViewAPI.Common.Constants;
using TigerViewAPI.DTOs.Common;
using TigerViewAPI.DTOs.Dicom;
using TigerViewAPI.DTOs.Patients;

namespace TigerViewAPI.Services.Interfaces
{
    public interface IDicomService
    {
        Task<CreateDicomUploadResponse> CreateUploadAsync(CreateDicomUploadRequest request);
        Task<UploadDicomFilesResponse> UploadFilesAsync(int uploadGroupId,
            UploadDicomFilesRequest request);
        Task<PatientDicomSummaryResponse> GetPatientDicomSummaryAsync(int patientId);

        Task<PagedResponse<DicomUploadHistoryItemResponse>>GetDicomUploadHistoryAsync(int patientId,
            PageRequest request,
            SortOrder sortOrder);

        Task<List<DicomImageListResponse>> GetImagesByUploadGroupIdAsync(int patientId,
            int uploadGroupId);

        Task<DicomFileResponse> GetDicomFileAsync(int imageId);
        Task<DicomFileResponse> GetThumbnailAsync(int imageId);

        Task SendDicomToPacsAsync(int imageId);
        Task<SendDicomToPacsResponse> SendDicomToPacsAsync(SendDicomToPacsRequest request);
    }
}
