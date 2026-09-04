namespace TigerViewAPI.Entities.Pacs
{
    public class PacsServerConfig
    {
        public int Id { get; set; }

        public string Name { get; set; } = null!;

        public string PacsServerAddress { get; set; } = null!;

        public int Port { get; set; }

        public string CallingAeTitle { get; set; } = null!;

        public string CalledAeTitle { get; set; } = null!;

        public bool IsActive { get; set; }

        public bool AutoSend { get; set; }

        public DateTimeOffset CreatedOn { get; set; }

        public int CreatedBy { get; set; }

        public DateTimeOffset? ModifiedOn { get; set; }

        public int? ModifiedBy { get; set; }

        public bool IsDeleted { get; set; }

        public DateTimeOffset? DeletedOn { get; set; }

        public int? DeletedBy { get; set; }
    }
}
