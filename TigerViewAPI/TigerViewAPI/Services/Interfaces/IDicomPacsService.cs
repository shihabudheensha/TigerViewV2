using FellowOakDicom;

namespace TigerViewAPI.Services.Interfaces
{
    public interface IDicomPacsService
    {
        Task SendAsync(DicomFile dicomFile,
            string pacsHost,
            int pacsPort,
            string callingAeTitle,
            string calledAeTitle);
    }
}
