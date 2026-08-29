import { init as coreInit } from "@cornerstonejs/core";
import { init as dicomImageLoaderInit } from "@cornerstonejs/dicom-image-loader";

let initializationPromise: Promise<void> | null = null;

export function initializeCornerstone(): Promise<void> {
  if (initializationPromise) {
    return initializationPromise;
  }

  initializationPromise = (async () => {
    try {
      await coreInit();

      await dicomImageLoaderInit({
        maxWebWorkers: 1,
      });

      console.log("Cornerstone initialized");
    } catch (error) {
      initializationPromise = null;
      throw error;
    }
  })();

  return initializationPromise;
}
