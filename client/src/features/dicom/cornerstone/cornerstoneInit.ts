import { init as coreInit } from "@cornerstonejs/core";

import { init as dicomImageLoaderInit } from "@cornerstonejs/dicom-image-loader";

import {
  init as toolsInit,
  addTool,
  PanTool,
  ZoomTool,
} from "@cornerstonejs/tools";

let initializationPromise: Promise<void> | null = null;

export function initializeCornerstone(): Promise<void> {
  if (initializationPromise) {
    return initializationPromise;
  }

  initializationPromise = (async () => {
    try {
      //Cornerstone Core
      await coreInit();

      //  DICOM Image Loader
      await dicomImageLoaderInit({
        maxWebWorkers: 1,
      });

      // Cornerstone Tools
      await toolsInit();

      // Register tools globally
      addTool(PanTool);
      addTool(ZoomTool);

      console.log("Cornerstone initialized");
    } catch (error) {
      // Allow another initialization attempt if initialization failed
      initializationPromise = null;

      console.error("Cornerstone initialization failed:", error);

      throw error;
    }
  })();

  return initializationPromise;
}
