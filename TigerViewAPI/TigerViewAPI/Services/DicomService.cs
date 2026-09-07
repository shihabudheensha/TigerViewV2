using FellowOakDicom;
using TigerViewAPI.Common.Constants;
using TigerViewAPI.Common.Exceptions;
using TigerViewAPI.DTOs.Common;
using TigerViewAPI.DTOs.Dicom;
using TigerViewAPI.DTOs.Patients;
using TigerViewAPI.Entities.Dicom;
using TigerViewAPI.Entities.Patients;
using TigerViewAPI.Repositories;
using TigerViewAPI.Repositories.Interfaces;
using TigerViewAPI.Services.Interfaces;

namespace TigerViewAPI.Services
{
    public class DicomService : IDicomService
    {
        private readonly ICurrentUserService _currentUserService;
        private readonly IPatientRepository _patientRepository;
        private readonly IDicomRepository _dicomRepository;
        private readonly IDicomParserService _dicomParserService;
        private readonly IDicomStorageService _dicomStorageService;
        private readonly IDicomThumbnailService _dicomThumbnailService;
        private readonly IDicomPacsService _dicomPacsService;
        private readonly IDicomPacsJobRepository _dicomPacsJobRepository;
        private readonly IPacsServerConfigRepository _pacsServerConfigRepository;
        public DicomService(ICurrentUserService currentUserService,
            IPatientRepository patientRepository,
            IDicomRepository dicomRepository,
            IDicomParserService dicomParserService,
            IDicomStorageService dicomStorageService,
            IDicomThumbnailService dicomThumbnailService,
            IDicomPacsService dicomPacsService,
            IDicomPacsJobRepository dicomPacsJobRepository,
            IPacsServerConfigRepository pacsServerConfigRepository)
        {
            _currentUserService = currentUserService;
            _patientRepository = patientRepository;
            _dicomRepository = dicomRepository;
            _dicomParserService = dicomParserService;
            _dicomStorageService = dicomStorageService;
            _dicomThumbnailService = dicomThumbnailService;
            _dicomPacsService = dicomPacsService;
            _dicomPacsJobRepository = dicomPacsJobRepository;
            _pacsServerConfigRepository = pacsServerConfigRepository;
        }
        public async Task<CreateDicomUploadResponse> CreateUploadAsync(CreateDicomUploadRequest request)
        {
            var userId = _currentUserService.UserId;

            if (userId is null)
                throw new UnauthorizedException("User is not authenticated.");

            var patient = await _patientRepository.GetByIdAsync(
                request.PatientId);

            if (patient is null)
                throw new NotFoundException("Patient not found.");

            var uploadGroup = new DicomUploadGroup
            {
                PatientId = request.PatientId,
                UploadedAt = DateTimeOffset.UtcNow,
                UploadedBy = userId.Value,

                TotalFiles = request.TotalFiles,
                SuccessfulFiles = 0,
                FailedFiles = 0
            };

            await _dicomRepository.AddUploadGroupAsync(uploadGroup);
            await _dicomRepository.SaveChangesAsync();

            return new CreateDicomUploadResponse
            {
                UploadGroupId = uploadGroup.Id
            };
        }
        public async Task<UploadDicomFilesResponse> UploadFilesAsync(int uploadGroupId,
            UploadDicomFilesRequest request)
        {
            ValidateUploadRequest(request);

            var uploadGroup = await GetUploadGroupAsync(uploadGroupId);

            var patient = await GetPatientAsync(uploadGroup.PatientId);

            var response = new UploadDicomFilesResponse
            {
                UploadGroupId = uploadGroupId
            };

            foreach (var file in request.Files)
            {
               var result = await ProcessFileAsync(file,patient, uploadGroupId);

                response.Files.Add(result);

                if (result.Status == DicomFileUploadStatus.Uploaded)
                    uploadGroup.SuccessfulFiles++;
                else
                    uploadGroup.FailedFiles++;
            }

            await _dicomRepository.SaveChangesAsync();

            return response;
        }
        public async Task<PatientDicomSummaryResponse> GetPatientDicomSummaryAsync(int patientId)
        {
            var patient = await _patientRepository.GetByIdAsync(patientId);

            if (patient is null)
                throw new NotFoundException("Patient not found.");

            return await _dicomRepository.GetPatientDicomSummaryAsync(patientId);
        }
        public async Task<PagedResponse<DicomUploadHistoryItemResponse>>GetDicomUploadHistoryAsync(
            int patientId,
            PageRequest request,
            SortOrder sortOrder)
        {
            var patient = await _patientRepository.GetByIdAsync(patientId);

            if (patient is null)
                throw new NotFoundException("Patient not found.");

            var pagedUploadGroups = await _dicomRepository.GetDicomUploadHistoryAsync(patientId,
                request,
                sortOrder);

            return new PagedResponse<DicomUploadHistoryItemResponse>
            {
                TotalCount = pagedUploadGroups.TotalCount,
                PageNumber = request.PageNumber,
                PageSize = request.PageSize,
                Items = pagedUploadGroups.Items
            };

        }
        public async Task<List<DicomImageListResponse>>GetImagesByUploadGroupIdAsync(int patientId,
            int uploadGroupId)
        {
            var patient = await _patientRepository.GetByIdAsync(patientId);

            if (patient is null)
                throw new NotFoundException("Patient not found.");

            var uploadGroup = await _dicomRepository
                .GetUploadGroupByIdAsync(uploadGroupId);

            if (uploadGroup is null ||
                uploadGroup.PatientId != patientId)
                throw new NotFoundException("Upload group not found.");

            return await _dicomRepository.GetImagesByUploadGroupIdAsync(uploadGroupId);
        }
        public async Task<DicomFileResponse>GetDicomFileAsync(int imageId)
        {
            var image = await _dicomRepository.GetImageByIdAsync(imageId);

            if (image is null)
                throw new NotFoundException("DICOM image not found.");

            var stream = await _dicomStorageService.OpenReadAsync(image.FilePath);

            return new DicomFileResponse() { 
                FileName = image.FileName,
                Stream = stream,
            };
        }
        public async Task<DicomFileResponse> GetThumbnailAsync(int imageId)
        {
            var image = await _dicomRepository.GetImageByIdAsync(imageId);

            if (image is null)
                throw new NotFoundException("DICOM image not found.");

            if (string.IsNullOrWhiteSpace(image.ThumbnailPath))
                throw new NotFoundException("Thumbnail is not available.");

            var stream = await _dicomStorageService.OpenReadAsync(image.ThumbnailPath);

            return new DicomFileResponse()
            {
                FileName = $"{image.Id}.jpg",
                Stream = stream,
            };
        }
        public async Task<SendDicomToPacsResponse> SendDicomToPacsAsync(SendDicomToPacsRequest request)
        {
            var pacsServer = await _pacsServerConfigRepository.GetByIdAsync(request.PacsServerId);

            if (pacsServer == null || pacsServer.IsDeleted || !pacsServer.IsActive)
                throw new NotFoundException("The selected PACS server is not available.");

            var imageIds = request.DicomImageIds.Distinct().ToList();

            var images = await _dicomRepository.GetByIdsAsync(imageIds);

            var existingJobs = await _dicomPacsJobRepository
                .GetByImageIdsAndPacsServerAsync(imageIds,request.PacsServerId);

            var existingJobByImageId = existingJobs.ToDictionary(x => x.DicomImageId);

            var response = new SendDicomToPacsResponse
            {
                TotalSelected = imageIds.Count
            };

            var newJobs = new List<DicomPacsJob>();
            var now = DateTimeOffset.UtcNow;

            foreach (var imageId in imageIds)
            {
                var image = images.FirstOrDefault(x => x.Id == imageId);

                if (image == null)
                {
                    response.NotFound++;
                    response.NotFoundImageIds.Add(imageId);
                    continue;
                }

                if (existingJobByImageId.TryGetValue(imageId,out var existingJob))
                {
                    switch (existingJob.Status)
                    {
                        case DicomPacsJobStatus.Sent:

                            response.AlreadySent++;
                            response.AlreadySentImageIds.Add(imageId);

                            break;

                        case DicomPacsJobStatus.Pending:
                        case DicomPacsJobStatus.Processing:

                            response.AlreadyQueued++;
                            response.AlreadyQueuedImageIds.Add(imageId);

                            break;

                        case DicomPacsJobStatus.Failed:

                            existingJob.Status = DicomPacsJobStatus.Pending;
                            existingJob.NextRetryAt = null;
                            existingJob.LastError = null;
                            existingJob.CompletedAt = null;

                            response.Retried++;
                            response.RetriedImageIds.Add(imageId);

                            break;
                    }

                    continue;
                }

                newJobs.Add(new DicomPacsJob
                {
                    DicomImageId = imageId,
                    PacsServerConfigId = request.PacsServerId,
                    Status = DicomPacsJobStatus.Pending,
                    AttemptCount = 0,
                    NextRetryAt = null,
                    LastError = null,
                    CreatedAt = now
                });

                response.JobsCreated++;
                response.QueuedImageIds.Add(imageId);
            }

            if (newJobs.Count > 0)
            {
                await _dicomPacsJobRepository.AddRangeAsync(newJobs);
                await _dicomPacsJobRepository.SaveChangesAsync();
            }

            return response;
        }
        public async Task SendDicomToPacsAsync(int imageId)
        {
            var image = await _dicomRepository.GetImageByIdAsync(imageId);

            if (image is null)
                throw new NotFoundException("DICOM image not found.");

            if (string.IsNullOrWhiteSpace(image.FilePath))
                throw new NotFoundException("DICOM file path not found.");

            if (!File.Exists(image.FilePath))
                throw new NotFoundException("DICOM file not found.");

            var dicomFile = await DicomFile.OpenAsync(image.FilePath);

            const string pacsHost = "192.168.4.97";
            const int pacsPort = 4000;
            const string callingAeTitle = "TIGERVIEW";
            const string calledAeTitle = "MY_SCP";

            await _dicomPacsService.SendAsync(dicomFile,
                pacsHost,
                pacsPort,
                callingAeTitle,
                calledAeTitle);
        }
        private static void ValidateUploadRequest(UploadDicomFilesRequest request)
        {
            if (request.Files.Count == 0)
            {
                throw new BadRequestException("At least one file is required.");
            }

            if (request.Files.Count > 4)
            {
                throw new BadRequestException("A maximum of 4 files can be uploaded at a time.");
            }
        }
        private async Task<DicomUploadGroup> GetUploadGroupAsync(int uploadGroupId)
        {
            var uploadGroup = await _dicomRepository
                .GetUploadGroupByIdAsync(uploadGroupId);

            if (uploadGroup is null)
            {
                throw new NotFoundException("Upload group not found.");
            }

            return uploadGroup;
        }
        private async Task<Patient> GetPatientAsync(int patientId)
        {
            var patient = await _patientRepository.GetByIdAsync(patientId);

            if (patient is null)
            {
                throw new NotFoundException("Patient not found.");
            }

            return patient;
        }
        private async Task<DicomFileUploadResult> ProcessFileAsync(IFormFile file,
            Patient patient,
            int uploadGroupId)
        {
           
            await using var stream = file.OpenReadStream();
            DicomFile dicomFile;
            try
            {
                dicomFile = await DicomFile.OpenAsync(stream);
            }
            catch
            {
                return new DicomFileUploadResult
                {
                    FileName = file.FileName,
                    Status = DicomFileUploadStatus.Rejected,
                    Reason = "The uploaded file is not a valid DICOM file."
                };
            }


            var parseResult = await _dicomParserService.ParseAsync(dicomFile);

            if (!parseResult.IsValid)
            {
                return new DicomFileUploadResult
                {
                    FileName = file.FileName,
                    Status = DicomFileUploadStatus.Rejected,
                    Reason = parseResult.Error
                };
            }

            var metadata = parseResult.Metadata!;

            var imageExists = await _dicomRepository
                .ImageExistsBySopUidAsync(metadata.SopInstanceUid);

            if (imageExists)
            {
                return new DicomFileUploadResult
                {
                    FileName = file.FileName,
                    Status = DicomFileUploadStatus.Rejected,
                    Reason = "A DICOM image with this SOP Instance UID already exists."
                };
            }

            var dicomPatient = CreateDicomPatientInfo(patient);

            _dicomParserService.UpdatePatientInfo(dicomFile,dicomPatient);

            await using var transaction = await _dicomRepository.BeginTransactionAsync();

            string? savedFilePath = null;
            string? savedThumbnailPath = null;

            try
            {
                var study = await GetOrCreateStudyAsync(metadata, patient.Id);
                var series = await GetOrCreateSeriesAsync(metadata, study);

                savedFilePath = await _dicomStorageService.SaveAsync(dicomFile,
                    patient.PatientCode,
                    metadata.StudyInstanceUid,
                    metadata.SeriesInstanceUid,
                    metadata.SopInstanceUid);

                var thumbnailPath = _dicomStorageService.GetThumbnailPath(patient.PatientCode,
                    metadata.StudyInstanceUid,
                    metadata.SeriesInstanceUid,
                    metadata.SopInstanceUid);

                savedThumbnailPath = await _dicomThumbnailService.GenerateAsync(dicomFile,thumbnailPath);

                var image = new DicomImage
                {
                    SopInstanceUid = metadata.SopInstanceUid,
                    GroupId = uploadGroupId,
                    FileName = $"{metadata.SopInstanceUid}.dcm",
                    FilePath = savedFilePath,
                    ThumbnailPath = savedThumbnailPath,
                    Series = series
                };

                await _dicomRepository.AddImageAsync(image);

                // adding dicom pacs jobs
                var pacsServers = await _pacsServerConfigRepository
                    .GetAutoSendServersAsync();

                var now = DateTimeOffset.UtcNow;

                var pacsJobs = pacsServers
                    .Select(pacsServer => new DicomPacsJob
                    {
                        DicomImage = image,
                        PacsServerConfigId = pacsServer.Id,
                        Status = DicomPacsJobStatus.Pending,
                        AttemptCount = 0,
                        CreatedAt = now
                    }).ToList();

                await _dicomPacsJobRepository.AddRangeAsync(pacsJobs);

                await _dicomRepository.SaveChangesAsync();

                await transaction.CommitAsync();

                return new DicomFileUploadResult
                {
                    FileName = file.FileName,
                    Status = DicomFileUploadStatus.Uploaded
                };
            }
            catch
            {
                await transaction.RollbackAsync();

                if (savedFilePath is not null)
                {
                    _dicomStorageService.Delete(savedFilePath);
                }

                if (savedThumbnailPath is not null)
                {
                    _dicomStorageService.Delete(savedThumbnailPath);
                }

                throw;
            }

           
        }
        private static DicomPatientInfo CreateDicomPatientInfo(Patient patient)
        {
            return new DicomPatientInfo
            {
                PatientId = patient.PatientCode,
                PatientName = $"{patient.LastName}^{patient.FirstName}",
                DateOfBirth = patient.DateOfBirth
            };
        }
        private async Task<DicomStudy> GetOrCreateStudyAsync(DicomMetadata metadata,int patientId)
        {
            var study = await _dicomRepository
                .GetStudyByUidAsync(metadata.StudyInstanceUid);

            if (study is not null)
            {
                return study;
            }

            study = new DicomStudy
            {
                StudyInstanceUid = metadata.StudyInstanceUid,
                PatientId = patientId,
                StudyDate = metadata.StudyDate,
                StudyDescription = metadata.StudyDescription
            };

            await _dicomRepository.AddStudyAsync(study);

            return study;
        }
        private async Task<DicomSeries> GetOrCreateSeriesAsync(DicomMetadata metadata, DicomStudy study)
        {
            var series = await _dicomRepository
                .GetSeriesByUidAsync(metadata.SeriesInstanceUid);

            if (series is not null)
            {
                return series;
            }

            series = new DicomSeries
            {
                SeriesInstanceUid = metadata.SeriesInstanceUid,
                SeriesNumber = metadata.SeriesNumber,
                SeriesDescription = metadata.SeriesDescription,

                Study = study
            };

            await _dicomRepository.AddSeriesAsync(series);

            return series;
        }
    }
}
