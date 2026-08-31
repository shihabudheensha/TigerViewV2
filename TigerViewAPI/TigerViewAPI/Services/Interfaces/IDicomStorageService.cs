using FellowOakDicom;

namespace TigerViewAPI.Services.Interfaces
{
    public interface IDicomStorageService
    {
        Task<string> SaveAsync(DicomFile dicomFile,
            string patientCode,
            string studyInstanceUid,
            string seriesInstanceUid,
            string sopInstanceUid);

        void Delete(string filePath);

        Task<Stream> OpenReadAsync(string filePath);

        string GetThumbnailPath(string patientCode,
            string studyInstanceUid,
            string seriesInstanceUid,
            string sopInstanceUid);
    }
}
