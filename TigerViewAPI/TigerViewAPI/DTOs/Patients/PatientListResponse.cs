namespace TigerViewAPI.DTOs.Patients
{
    public class PatientListResponse
    {
        public int Id { get; set; }

        public required string PatientCode { get; set; }

        public required string FirstName { get; set; }

        public required string LastName { get; set; }

        public int GenderId { get; set; }
        public required string GenderName { get; set; }

        public DateOnly DateOfBirth { get; set; }

        public string? MobileNo { get; set; }

        public int? BloodGroupId { get; set; }
        public string? BloodGroupName { get; set; }

        public string? Address { get; set; }

        public DateTimeOffset CreatedOn { get; set; }

        public int NumberOfStudies { get; set; }
    }
}
