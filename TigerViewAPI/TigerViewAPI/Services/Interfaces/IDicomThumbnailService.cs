using FellowOakDicom;

namespace TigerViewAPI.Services.Interfaces
{
    public interface IDicomThumbnailService
    {
        Task<string?> GenerateAsync(DicomFile dicomFile,string thumbnailPath);
    }
}
