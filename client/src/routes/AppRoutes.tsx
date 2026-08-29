import { Routes, Route } from "react-router-dom";

import MainLayout from "../components/layout/MainLayout";
import UsersPage from "../features/users/pages/UsersPage";
import LoginPage from "../features/auth/pages/LoginPage";
import ProtectedRoute from "./ProtectedRoute";
import PublicRoute from "./PublicRoute";
import PatientPage from "../features/patients/pages/PatientPage";
import PatientDetailsPage from "../features/patients/patientDetails/pages/PatientDetailsPage";
import DicomUploadPage from "../features/dicom/pages/DicomUploadPage";
import DicomViewer from "../features/dicom/pages/DicomViewer";
import PatientImagesPage from "../features/patients/pages/PatientImagesPage";

export default function AppRoutes() {
  return (
    <Routes>
      {/* Public routes */}
      <Route element={<PublicRoute />}>
        <Route path="/" element={<LoginPage />} />
        <Route path="/login" element={<LoginPage />} />
      </Route>

      {/* Application Routes */}
      <Route element={<ProtectedRoute />}>
        <Route element={<MainLayout />}>
          <Route path="/users" element={<UsersPage />} />
          <Route path="/patients" element={<PatientPage />} />
          <Route path="/patients/:id" element={<PatientDetailsPage />} />
          <Route
            path="/patients/:id/dicom/upload"
            element={<DicomUploadPage />}
          />
          <Route
            path="/patients/:patientId/upload-groups/:uploadGroupId/viewer"
            element={<PatientImagesPage />}
          />
          <Route path="/viewer" element={<DicomViewer />} />
        </Route>
      </Route>
    </Routes>
  );
}
