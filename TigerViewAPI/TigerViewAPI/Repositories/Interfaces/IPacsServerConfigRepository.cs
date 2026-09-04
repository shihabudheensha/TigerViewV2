using TigerViewAPI.Entities.Pacs;

namespace TigerViewAPI.Repositories.Interfaces
{
    public interface IPacsServerConfigRepository
    {
        Task<List<PacsServerConfig>> GetAutoSendServersAsync();
    }
}
