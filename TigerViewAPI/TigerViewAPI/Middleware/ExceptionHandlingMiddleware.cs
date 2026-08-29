using TigerViewAPI.Common.Exceptions;
using TigerViewAPI.Common.Responses;

namespace TigerViewAPI.Middleware
{
    public class ExceptionHandlingMiddleware
    {
        private readonly RequestDelegate _next;
        public ExceptionHandlingMiddleware(RequestDelegate next)
        {
            _next = next;
        }

        public async Task InvokeAsync(HttpContext context)
        {
            try
            {
                await _next(context);
            }
            catch (Exception ex)
            {
                int statusCode = GetStatusCode(ex);
                var errorResponse = new ErrorResponse()
                {
                    Status = statusCode,
                    Message = statusCode == StatusCodes.Status500InternalServerError
                     ? "An unexpected error occurred." : ex.Message,
                };

                context.Response.StatusCode = statusCode;
                context.Response.ContentType = "application/json";

                await context.Response.WriteAsJsonAsync(errorResponse);
            }
        }
        private static int GetStatusCode(Exception exception) {

            return exception switch
            {
                NotFoundException => StatusCodes.Status404NotFound,
                ValidationException => StatusCodes.Status400BadRequest,
                ForbiddenException => StatusCodes.Status403Forbidden,
                ConflictException => StatusCodes.Status409Conflict,
                UnauthorizedException => StatusCodes.Status401Unauthorized,
                BadRequestException => StatusCodes.Status400BadRequest,
                _ => StatusCodes.Status500InternalServerError

            };
        }
    }
}
