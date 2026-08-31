export const DICOM_TOOLS = {
  PAN: "Pan",
  ZOOM: "Zoom",
} as const;

export type DicomActiveTool =
  (typeof DICOM_TOOLS)[keyof typeof DICOM_TOOLS] | null;