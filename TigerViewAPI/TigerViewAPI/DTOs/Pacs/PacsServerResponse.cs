namespace TigerViewAPI.DTOs.Pacs
{
    public class PacsServerResponse
    {
        public int Id { get; set; }
        public required string Name { get; set; }
        public required string PacsServerAddress { get; set; }
    }
}
