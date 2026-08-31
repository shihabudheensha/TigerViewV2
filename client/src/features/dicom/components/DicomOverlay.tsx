import { calculateAge } from "../../../utils/ageUtils";
import type { Patient } from "../../patients/types";

interface DicomOverlayProps {
  patient: Patient;
}
export default function DicomOverlay({ patient, }: DicomOverlayProps) {
  return (
    <>
      <div className="tv-dicom-patient-info">
        <span>{patient.patientCode}</span>

        <span>
          {patient.firstName} {patient.lastName}
        </span>

        <span>{patient.genderName?.[0]} | {calculateAge(patient.dateOfBirth)} Y </span>

        <span>
          {new Date(patient.dateOfBirth).toLocaleDateString("en-GB", {
            day: "2-digit",
            month: "short",
            year: "numeric",
          })}
        </span>
      </div>

      {/* <div className="tv-dicom-image-info-overlay">
        <span>View: PA</span>

        <span>Image: 3/15</span>

        <span>WL: 1500 WW: 3500</span>

        <span>Zoom: 1.00x</span>
      </div>
    */}
    </>
  );
}
