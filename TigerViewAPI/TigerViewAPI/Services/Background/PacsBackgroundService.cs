using FellowOakDicom;
using TigerViewAPI.Entities.Dicom;
using TigerViewAPI.Repositories.Interfaces;
using TigerViewAPI.Services.Interfaces;

namespace TigerViewAPI.Services.Background
{
    public class PacsBackgroundService : BackgroundService
    {
        private readonly IServiceScopeFactory _scopeFactory;
        private readonly ILogger<PacsBackgroundService> _logger;

        public PacsBackgroundService(IServiceScopeFactory scopeFactory,
            ILogger<PacsBackgroundService> logger)
        {
            _scopeFactory = scopeFactory;
            _logger = logger;
        }
        protected override async Task ExecuteAsync(CancellationToken stoppingToken)
        {
            _logger.LogInformation("PACS background service started.");

            while (!stoppingToken.IsCancellationRequested)
            {
                try
                {
                    using var scope = _scopeFactory.CreateScope();

                    var repository = scope.ServiceProvider.GetRequiredService<IDicomPacsJobRepository>();

                    var pacsService = scope.ServiceProvider.GetRequiredService<IDicomPacsService>();

                    var job = await repository.GetNextPendingJobAsync(DateTimeOffset.UtcNow);

                    if (job is null)
                    {
                        await Task.Delay(TimeSpan.FromSeconds(5),stoppingToken);

                        continue;
                    }

                    await ProcessJobAsync(job,repository,pacsService);
                }
                catch (OperationCanceledException) when (stoppingToken.IsCancellationRequested)
                {
                    break;
                }
                catch (Exception ex)
                {
                    _logger.LogError(ex,"Unexpected error occurred in PACS background service.");

                    await Task.Delay(TimeSpan.FromSeconds(5),stoppingToken);
                }
            }

            _logger.LogInformation("PACS background service stopped.");
        }

        private async Task ProcessJobAsync(DicomPacsJob job,
            IDicomPacsJobRepository repository,
            IDicomPacsService pacsService)
        {
            try
            {
                _logger.LogInformation("Processing PACS job {JobId} for DICOM image {DicomImageId}.",
                    job.Id,job.DicomImageId);

                await repository.MarkProcessingAsync(job,DateTimeOffset.UtcNow);

                var dicomFile = await DicomFile.OpenAsync(job.DicomImage.FilePath);

                var pacsServer = job.PacsServerConfig;
                await pacsService.SendAsync(dicomFile,
                    pacsServer.PacsServerAddress,
                    pacsServer.Port,
                    pacsServer.CallingAeTitle,
                    pacsServer.CalledAeTitle);

                await repository.MarkSentAsync(job,DateTimeOffset.UtcNow);

                _logger.LogInformation("PACS job {JobId} completed successfully.",job.Id);
            }
            catch (Exception ex)
            {
                _logger.LogError(ex,"PACS job {JobId} failed.",job.Id);

                await HandleFailureAsync(job,repository,ex);
            }
        }

        private async Task HandleFailureAsync(DicomPacsJob job,
            IDicomPacsJobRepository repository,
            Exception exception)
        {
            const int maxAttempts = 5;

            var nextAttempt = job.AttemptCount + 1;

            if (nextAttempt >= maxAttempts)
            {
                await repository.MarkFailedAsync(job,exception.Message);

                _logger.LogError("PACS job {JobId} permanently failed after {AttemptCount} attempts.",
                    job.Id,
                    nextAttempt);

                return;
            }

            var retryDelay = CalculateRetryDelay(nextAttempt);

            var nextRetryAt = DateTimeOffset.UtcNow.Add(retryDelay);

            await repository.ScheduleRetryAsync(job,nextRetryAt,exception.Message);

            _logger.LogWarning(
                "PACS job {JobId} failed. Retry {Attempt}/{MaxAttempts} scheduled at {NextRetryAt}.",
                job.Id,
                nextAttempt,
                maxAttempts,
                nextRetryAt);
        }
        private static TimeSpan CalculateRetryDelay(int attempt)
        {
            return attempt switch
            {
                1 => TimeSpan.FromMinutes(1),
                2 => TimeSpan.FromMinutes(5),
                3 => TimeSpan.FromMinutes(15),
                4 => TimeSpan.FromMinutes(30),
                _ => TimeSpan.FromHours(1)
            };
        }
    }
}
