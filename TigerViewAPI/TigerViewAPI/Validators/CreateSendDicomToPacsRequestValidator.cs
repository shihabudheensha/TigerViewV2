using FluentValidation;
using TigerViewAPI.DTOs.Dicom;

namespace TigerViewAPI.Validators
{
    public class CreateSendDicomToPacsRequestValidator 
        : AbstractValidator<SendDicomToPacsRequest>
    {
        public CreateSendDicomToPacsRequestValidator()
        {
            RuleFor(x => x.PacsServerId)
                .GreaterThan(0)
                .WithMessage("A valid PACS server must be selected.");

            RuleFor(x => x.DicomImageIds)
                .NotEmpty()
                .WithMessage("At least one DICOM image must be selected.");
        }
    }
}
