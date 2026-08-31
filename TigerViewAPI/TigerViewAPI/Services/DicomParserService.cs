using FellowOakDicom;
using TigerViewAPI.DTOs.Dicom;
using TigerViewAPI.Services.Interfaces;

namespace TigerViewAPI.Services
{
    public class DicomParserService : IDicomParserService
    {
        public async Task<DicomParseResult> ParseAsync(DicomFile dicomFile)
        {
            try
            {
                var dataset = dicomFile.Dataset;

                var studyInstanceUid =
                    dataset.GetSingleValueOrDefault<string?>(
                        DicomTag.StudyInstanceUID,
                        null);

                var seriesInstanceUid =
                    dataset.GetSingleValueOrDefault<string?>(
                        DicomTag.SeriesInstanceUID,
                        null);

                var sopInstanceUid =
                    dataset.GetSingleValueOrDefault<string?>(
                        DicomTag.SOPInstanceUID,
                        null);

                if (!IsValidUid(studyInstanceUid))
                {
                    return new DicomParseResult
                    {
                        IsValid = false,
                        Error = "Study Instance UID is missing or invalid."
                    };
                }

                if (!IsValidUid(seriesInstanceUid))
                {
                    return new DicomParseResult
                    {
                        IsValid = false,
                        Error = "Series Instance UID is missing or invalid."
                    };
                }

                if (!IsValidUid(sopInstanceUid))
                {
                    return new DicomParseResult
                    {
                        IsValid = false,
                        Error = "SOP Instance UID is missing or invalid."
                    };
                }

                var studyDate = dataset
                    .GetSingleValueOrDefault<string?>(DicomTag.StudyDate, null);

                var studyDescription = dataset
                    .GetSingleValueOrDefault<string?>(DicomTag.StudyDescription, null);

                var seriesDescription = dataset
                    .GetSingleValueOrDefault<string?>(DicomTag.SeriesDescription, null);

                int? seriesNumber = null;

                if (dataset.Contains(DicomTag.SeriesNumber))
                {
                    var value = dataset
                        .GetSingleValueOrDefault<string?>(DicomTag.SeriesNumber,null);

                    if (int.TryParse(value, out var number))
                    {
                        seriesNumber = number;
                    }
                }

                DateOnly? parsedStudyDate = null;

                if (!string.IsNullOrWhiteSpace(studyDate) &&
                    DateOnly.TryParseExact(
                        studyDate,
                        "yyyyMMdd",
                        out var date))
                {
                    parsedStudyDate = date;
                }



                var metadata = new DicomMetadata
                {
                    StudyInstanceUid = studyInstanceUid!,
                    SeriesInstanceUid = seriesInstanceUid!,
                    SopInstanceUid = sopInstanceUid!,

                    StudyDate = parsedStudyDate,
                    StudyDescription = studyDescription,

                    SeriesNumber = seriesNumber,
                    SeriesDescription = seriesDescription
                };

                return new DicomParseResult
                {
                    IsValid = true,
                    DicomFile = dicomFile,
                    Metadata = metadata
                };
            }
            catch
            {
                return new DicomParseResult
                {
                    IsValid = false,
                    Error = "The uploaded file is not a valid DICOM file."
                };
            }
        }
        public void UpdatePatientInfo(DicomFile dicomFile,DicomPatientInfo patientInfo)
        {
            var dataset = dicomFile.Dataset;

            dataset.AddOrUpdate(DicomTag.PatientID,patientInfo.PatientId);

            dataset.AddOrUpdate(DicomTag.PatientName,patientInfo.PatientName);

            dataset.AddOrUpdate(DicomTag.PatientBirthDate,
                patientInfo.DateOfBirth.ToString("yyyyMMdd"));

        }

        private static bool IsValidUid(string? uid)
        {
            if (string.IsNullOrWhiteSpace(uid))
                return false;

            uid = uid.Trim();

            // DICOM UID maximum length is 64 characters.
            if (uid.Length > 64)
                return false;

            // UID must contain only digits and dots.
            if (uid.Any(c => !char.IsDigit(c) && c != '.'))
                return false;

            // Must not start or end with a dot.
            if (uid.StartsWith('.') || uid.EndsWith('.'))
                return false;

            // Empty components are not allowed.
            if (uid.Contains(".."))
                return false;

            return true;
        }
    }
}
