import { DICOM_UPLOAD_SORT_ORDER } from "../../constants/dicomUpload";
import { api } from "../../services/api";
import type { DicomFile } from "../dicom/dicomTypes";
import type {
  BloodGroup,
  CreatePatientRequest,
  Gender,
  GetDicomFilesByUploadGroupRequest,
  GetPatientDicomUploadsParams,
  GetPatientDicomUploadsResponse,
  GetPatientsParams,
  GetPatientsResponse,
  Patient,
  PatientDicomSummary,
  UpdatePatientRequest,
} from "./types";

export const patientsApi = api.injectEndpoints({
  endpoints: (builder) => ({
    getPatients: builder.query<GetPatientsResponse, GetPatientsParams>({
      query: (params) => ({
        url: "/patients",
        method: "GET",
        params,
      }),
      providesTags: (result) =>
        result
          ? [
              { type: "Patients", id: "LIST" },
              ...result.items.map((patient) => ({
                type: "Patients" as const,
                id: patient.id,
              })),
            ]
          : [{ type: "Patients", id: "LIST" }],
    }),
    getGenders: builder.query<Gender[], void>({
      query: () => ({
        url: "/patients/genders",
        method: "GET",
      }),
    }),
    getBloodGroups: builder.query<BloodGroup[], void>({
      query: () => ({
        url: "/patients/blood-groups",
        method: "GET",
      }),
    }),
    createPatient: builder.mutation<Patient, CreatePatientRequest>({
      query: (body) => ({
        url: "/patients",
        method: "POST",
        body,
      }),

      invalidatesTags: [{ type: "Patients", id: "LIST" }],
    }),
    getPatientById: builder.query<Patient, number>({
      query: (id) => ({
        url: `/patients/${id}`,
        method: "GET",
      }),
      providesTags: (_result, _error, id) => [{ type: "Patients", id }],
    }),
    updatePatient: builder.mutation<
      Patient,
      { id: number; body: UpdatePatientRequest }
    >({
      query: ({ id, body }) => ({
        url: `/patients/${id}`,
        method: "PUT",
        body,
      }),

      invalidatesTags: (_result, _error, { id }) => [
        { type: "Patients", id: "LIST" },
        { type: "Patients", id },
      ],
    }),
    deletePatient: builder.mutation<void, number>({
      query: (id) => ({
        url: `/patients/${id}`,
        method: "DELETE",
      }),

      invalidatesTags: (_result, _error, id) => [
        { type: "Patients", id },
        { type: "Patients", id: "LIST" },
      ],
    }),
    getPatientDicomSummary: builder.query<PatientDicomSummary, number>({
      query: (patientId) => ({
        url: `/Patients/${patientId}/dicom-summary`,
        method: "GET",
      }),
      providesTags: (_result, _error, patientId) => [
        {
          type: "PatientDicomSummary",
          id: patientId,
        },
      ],
    }),
    getPatientDicomUploads: builder.query<
      GetPatientDicomUploadsResponse,
      GetPatientDicomUploadsParams
    >({
      query: ({
        patientId,
        pageNumber,
        pageSize,
        sortOrder = DICOM_UPLOAD_SORT_ORDER.NEWEST,
      }) => ({
        url: `/Patients/${patientId}/dicom-uploads`,
        method: "GET",
        params: {
          pageNumber,
          pageSize,
          sortOrder,
        },
      }),
      providesTags: (_result, _error, { patientId }) => [
        {
          type: "PatientDicomUploads",
          id: patientId,
        },
      ],
    }),
    getDicomFilesByUploadGroup: builder.query<
      DicomFile[],
      GetDicomFilesByUploadGroupRequest
    >({
      query: ({ patientId, uploadGroupId }) => ({
        url: `/Patients/${patientId}/dicom-uploads/${uploadGroupId}/files`,
        method: "GET",
      }),
    }),
  }),
});

export const {
  useGetPatientsQuery,
  useGetGendersQuery,
  useGetBloodGroupsQuery,
  useGetPatientByIdQuery,
  useCreatePatientMutation,
  useUpdatePatientMutation,
  useDeletePatientMutation,
  useGetPatientDicomSummaryQuery,
  useGetPatientDicomUploadsQuery,
  useGetDicomFilesByUploadGroupQuery,
} = patientsApi;
