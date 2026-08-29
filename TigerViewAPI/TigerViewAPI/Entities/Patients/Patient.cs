using TigerViewAPI.Entities.Dicom;

namespace TigerViewAPI.Entities.Patients
{
    public class Patient
    {
        public int Id { get; set; }

        public string PatientCode { get; set; } = string.Empty;

        public string FirstName { get; set; } = string.Empty;

        public string LastName { get; set; } = string.Empty;

        public int GenderId { get; set; }

        public Gender Gender { get; set; } = null!;

        public DateOnly DateOfBirth { get; set; }

        public string? MobileNo { get; set; }

        public int? BloodGroupId { get; set; }

        public BloodGroup? BloodGroup { get; set; }

        public string? Address { get; set; }

        public DateTimeOffset CreatedOn { get; set; }

        public int CreatedBy { get; set; }

        public DateTimeOffset? ModifiedOn { get; set; }

        public int? ModifiedBy { get; set; }

        public bool IsDeleted { get; set; }

        public DateTimeOffset? DeletedOn { get; set; }

        public int? DeletedBy { get; set; }

        public ICollection<DicomStudy> DicomStudies { get; set; } = new List<DicomStudy>();
    }
}
