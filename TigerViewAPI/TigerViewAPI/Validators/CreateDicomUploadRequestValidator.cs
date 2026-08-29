using FluentValidation;
using TigerViewAPI.DTOs.Dicom;

namespace TigerViewAPI.Validators
{
    public class CreateDicomUploadRequestValidator 
        : AbstractValidator<CreateDicomUploadRequest>
    {
        public CreateDicomUploadRequestValidator()
        {
            RuleFor(x => x.PatientId)
              .GreaterThan(0);

            RuleFor(x => x.TotalFiles)
             .GreaterThan(0);
        }
    }
}
