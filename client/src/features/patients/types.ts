export interface Patient {
  id: number;
  patientCode: string;
  firstName: string;
  lastName: string;
  genderId: number;
  genderName: string;
  dateOfBirth: string;
  mobileNo: string | null;
  bloodGroupId: number | null;
  bloodGroupName: string | null;
  address: string | null;
  createdOn: string;
}

export interface PatientListItem extends Patient {
  numberOfStudies: number;
}

export interface GetPatientsResponse {
  totalCount: number;
  pageNumber: number;
  pageSize: number;
  items: PatientListItem[];
}

export interface GetPatientsParams {
  pageNumber: number;
  pageSize: number;
  search?: string;
}

export interface Gender {
  id: number;
  name: string;
}

export interface BloodGroup {
  id: number;
  name: string;
}

export interface CreatePatientRequest {
  firstName: string;
  lastName: string;
  genderId: number;
  dateOfBirth: string;
  mobileNo: string | null;
  bloodGroupId: number | null;
  address: string | null;
}

export interface UpdatePatientRequest {
  firstName: string;
  lastName: string;
  genderId: number;
  dateOfBirth: string;
  mobileNo: string | null;
  bloodGroupId: number | null;
  address: string | null;
}

export interface PatientDicomSummary {
  totalImages: number;
  totalUploads: number;
  firstUploadAt: string | null;
  lastUploadAt: string | null;
}

export interface PatientDicomUpload {
  uploadGroupId: number;
  uploadedAt: string;
  uploadedBy: string;
  successfulFiles: number;
}

export interface GetPatientDicomUploadsResponse {
  totalCount: number;
  pageNumber: number;
  pageSize: number;
  items: PatientDicomUpload[];
}

export interface GetPatientDicomUploadsParams {
  patientId: number;
  pageNumber: number;
  pageSize: number;
  sortOrder?: "Newest" | "Oldest";
}

export interface GetDicomFilesByUploadGroupRequest {
  patientId: number;
  uploadGroupId: number;
}
