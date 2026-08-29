using FluentValidation;
using TigerViewAPI.DTOs.Common;

namespace TigerViewAPI.Validators.Common
{
    namespace TigerViewAPI.Validators.Common
    {
        public class PagedRequestValidator : AbstractValidator<PageRequest>
        {
            public PagedRequestValidator()
            {
                RuleFor(x => x.PageNumber)
                    .GreaterThanOrEqualTo(1);

                RuleFor(x => x.PageSize)
                    .InclusiveBetween(1, 50);
            }
        }
    }
}
