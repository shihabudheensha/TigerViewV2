using FellowOakDicom;
using FellowOakDicom.Network;
using FellowOakDicom.Network.Client;
using TigerViewAPI.Services.Interfaces;

namespace TigerViewAPI.Services
{
    public class DicomPacsService : IDicomPacsService
    {
        public async Task SendAsync(DicomFile dicomFile,
            string pacsHost,
            int pacsPort,
            string callingAeTitle,
            string calledAeTitle)
        {
            var client = DicomClientFactory.Create(pacsHost,
                pacsPort,
                false,
                callingAeTitle,
                calledAeTitle);

            var request = new DicomCStoreRequest(dicomFile);

            await client.AddRequestAsync(request);

            await client.SendAsync();
        }
    }
}
