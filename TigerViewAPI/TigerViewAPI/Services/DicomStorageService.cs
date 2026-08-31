using FellowOakDicom;
using Microsoft.Extensions.Options;
using System.Security.Cryptography;
using System.Text;
using TigerViewAPI.Common.Dicom;
using TigerViewAPI.Common.Exceptions;
using TigerViewAPI.Services.Interfaces;

namespace TigerViewAPI.Services
{
    public class DicomStorageService : IDicomStorageService
    {
        private readonly DicomStorageOptions _options;

        public DicomStorageService(IOptions<DicomStorageOptions> options)
        {
            _options = options.Value;
        }
        public async Task<string> SaveAsync(DicomFile dicomFile,
            string patientCode,
            string studyInstanceUid,
            string seriesInstanceUid,
            string sopInstanceUid)
        {
            var studyHash = HashUid(studyInstanceUid);
            var seriesHash = HashUid(seriesInstanceUid);
            var sopHash = HashUid(sopInstanceUid);

            var directory = Path.Combine(_options.RootPath,
                patientCode,
                studyHash,
                seriesHash);

            Directory.CreateDirectory(directory);

            var fileName = $"{sopHash}.dcm";

            var physicalPath = Path.Combine(directory,fileName);

            await using var stream = new FileStream(physicalPath,
                FileMode.Create,
                FileAccess.Write,
                FileShare.None,
                bufferSize: 1024 * 1024,
                useAsync: true);

            await dicomFile.SaveAsync(stream);

            // Path stored in the database
            return Path.Combine(_options.RootPath,
                patientCode,
                studyHash,
                seriesHash,
                fileName);
        }
        public void Delete(string filePath)
        {
            if (File.Exists(filePath))
            {
                File.Delete(filePath);
            }
        }
        public Task<Stream> OpenReadAsync(string filePath)
        {
            if (!File.Exists(filePath))
                throw new NotFoundException("file not found.");

            Stream stream = new FileStream(filePath,
                FileMode.Open,
                FileAccess.Read,
                FileShare.Read,
                bufferSize: 64 * 1024,
                useAsync: true);

            return Task.FromResult(stream);
        }
        public string GetThumbnailPath(string patientCode,
            string studyInstanceUid,
            string seriesInstanceUid,
            string sopInstanceUid)
        {
            var directory = GetSeriesDirectory(patientCode,studyInstanceUid,seriesInstanceUid);
            var sopHash = HashUid(sopInstanceUid);

            return Path.Combine(directory,$"{sopHash}.jpg");
        }
        private string GetSeriesDirectory(string patientCode,
            string studyInstanceUid,
            string seriesInstanceUid)
        {
        
            var studyHash = HashUid(studyInstanceUid);
            var seriesHash = HashUid(seriesInstanceUid);

            return Path.Combine(_options.RootPath,patientCode,studyHash,seriesHash);
        }
        private static string HashUid(string uid)
        {
            ArgumentException.ThrowIfNullOrWhiteSpace(uid);

            var bytes = Encoding.UTF8.GetBytes(uid);

            var hash = SHA256.HashData(bytes);

            return Convert.ToHexString(hash[..16]).ToLowerInvariant();
        }
    }
}
