using Microsoft.EntityFrameworkCore;
using TigerViewAPI.Data;
using TigerViewAPI.Entities.Pacs;
using TigerViewAPI.Repositories.Interfaces;

namespace TigerViewAPI.Repositories
{
    public class PacsServerConfigRepository : IPacsServerConfigRepository
    {
        private readonly ApplicationDbContext _context;

        public PacsServerConfigRepository(ApplicationDbContext context)
        {
            _context = context;
        }
        public async Task<List<PacsServerConfig>> GetAutoSendServersAsync()
        {
            return await _context.PacsServerConfigs
                .Where(x => !x.IsDeleted && x.IsActive && x.AutoSend)
                .ToListAsync();
        }
    }
}
