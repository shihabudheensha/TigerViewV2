using FellowOakDicom;
using FellowOakDicom.Imaging;
using SixLabors.ImageSharp;
using SixLabors.ImageSharp.Formats.Jpeg;
using SixLabors.ImageSharp.Processing;
using TigerViewAPI.Services.Interfaces;

namespace TigerViewAPI.Services
{
    public class DicomThumbnailService : IDicomThumbnailService
    {
        public async Task<string?> GenerateAsync(DicomFile dicomFile,string thumbnailPath)
        {
            try
            {
                var dicomImage = new DicomImage(dicomFile.Dataset);

                if (dicomImage.NumberOfFrames == 0)
                    return null;

                var renderedImage = dicomImage.RenderImage(0);

                Console.WriteLine($"Rendered image: {renderedImage?.GetType().FullName ?? "NULL"}");

                if (renderedImage is null)
                    return null;

                using var sharpImage = renderedImage.AsSharpImage();

                sharpImage.Mutate(x => x.Resize(new ResizeOptions
                {
                    Size = new Size(256, 256),
                    Mode = ResizeMode.Max
                }));

                var directory = Path.GetDirectoryName(thumbnailPath);

                if (!string.IsNullOrEmpty(directory))
                    Directory.CreateDirectory(directory);

                await sharpImage.SaveAsJpegAsync(thumbnailPath,new JpegEncoder{Quality = 85});

                return thumbnailPath;
            }
            catch
            {
                // Thumbnail generation failure should not
                // reject an otherwise valid DICOM.
                return null;
            }
        }
    }
}
