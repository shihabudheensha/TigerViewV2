using FellowOakDicom;
using TigerViewAPI.DTOs.Pacs;

namespace TigerViewAPI.Services.Interfaces
{
    public interface IDicomPacsService
    {
        Task SendAsync(DicomFile dicomFile,
            string pacsHost,
            int pacsPort,
            string callingAeTitle,
            string calledAeTitle);
        Task<List<PacsServerResponse>> GetAvailableServersAsync();
    }
}
