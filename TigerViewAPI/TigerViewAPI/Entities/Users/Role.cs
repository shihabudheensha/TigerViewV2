namespace TigerViewAPI.Entities.Users
{
    public class Role
    {
        public int Id { get; set; }
        public string Name { get; set; } = null!;

        public string? Description { get; set; }
        public DateTime CreatedOn { get; set; }


    }
}
