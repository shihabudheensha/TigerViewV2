namespace TigerViewAPI.DTOs.Patients
{
    public class CreatePatientRequest
    {
        public required string FirstName { get; set; }

        public required string LastName { get; set; }

        public int GenderId { get; set; }

        public DateOnly DateOfBirth { get; set; }

        public string? MobileNo { get; set; }

        public int? BloodGroupId { get; set; }

        public string? Address { get; set; }
    }
}
