using FellowOakDicom;
using FellowOakDicom.Network;
using FellowOakDicom.Network.Client;
using TigerViewAPI.DTOs.Pacs;
using TigerViewAPI.Repositories.Interfaces;
using TigerViewAPI.Services.Interfaces;

namespace TigerViewAPI.Services
{
    public class DicomPacsService : IDicomPacsService
    {
        private readonly IPacsServerConfigRepository _pacsServerConfigRepository;
        public DicomPacsService(IPacsServerConfigRepository pacsServerConfigRepository)
        {
            _pacsServerConfigRepository = pacsServerConfigRepository;
        }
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
        public async Task<List<PacsServerResponse>> GetAvailableServersAsync()
        {
            var servers = await _pacsServerConfigRepository
                .GetAvailableServersAsync();

            return servers
                .Select(x => new PacsServerResponse {Id = x.Id,
                    Name = x.Name,
                    PacsServerAddress=x.PacsServerAddress})
                .ToList();
        }
    }
}
