using FellowOakDicom;
using TigerViewAPI.DTOs.Dicom;

namespace TigerViewAPI.Services.Interfaces
{
    public interface IDicomParserService
    {
        Task<DicomParseResult> ParseAsync(DicomFile dicomFile);
        void UpdatePatientInfo(DicomFile dicomFile,DicomPatientInfo patientInfo);
    }
}
