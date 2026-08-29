using System.Text.Json.Serialization;

namespace TigerViewAPI.Common.Constants
{
    [JsonConverter(typeof(JsonStringEnumConverter))]
    public enum DicomFileUploadStatus
    {
        Uploaded,
        Rejected
    }
}
