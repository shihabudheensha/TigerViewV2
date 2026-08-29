using FluentValidation;
using TigerViewAPI.DTOs.Patients;

namespace TigerViewAPI.Validators
{
    public class CreatePatientRequestValidator 
        : AbstractValidator<CreatePatientRequest>
    {
        public CreatePatientRequestValidator()
        {
            RuleFor(x => x.FirstName)
                .NotEmpty()
                .MinimumLength(2)
                .MaximumLength(50);

            RuleFor(x => x.LastName)
                .NotEmpty()
                .MinimumLength(1)
                .MaximumLength(50);

            RuleFor(x => x.GenderId)
                .GreaterThan(0);

            RuleFor(x => x.DateOfBirth)
                .NotEmpty()
                .LessThanOrEqualTo(
                    DateOnly.FromDateTime(DateTime.UtcNow));

            RuleFor(x => x.MobileNo)
                .MaximumLength(20)
                .When(x => !string.IsNullOrWhiteSpace(x.MobileNo));

            RuleFor(x => x.BloodGroupId)
                .GreaterThan(0)
                .When(x => x.BloodGroupId.HasValue);

            RuleFor(x => x.Address)
                .MaximumLength(500)
                .When(x => !string.IsNullOrWhiteSpace(x.Address));
        }
    }
}
