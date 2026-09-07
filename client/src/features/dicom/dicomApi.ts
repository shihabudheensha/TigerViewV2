import { api } from "../../services/api";
import type {
  CreateUploadGroupRequest,
  CreateUploadGroupResponse,
  PacsServer,
  SendDicomToPacsRequest,
  SendDicomToPacsResponse,
  UploadDicomBatchRequest,
  UploadDicomBatchResponse,
} from "./dicomTypes";

export const dicomApi = api.injectEndpoints({
  endpoints: (builder) => ({
    createUploadGroup: builder.mutation<
      CreateUploadGroupResponse,
      CreateUploadGroupRequest
    >({
      query: (body) => ({
        url: "/Dicom/uploads",
        method: "POST",
        body,
      }),
    }),
    uploadDicomBatch: builder.mutation<
      UploadDicomBatchResponse,
      UploadDicomBatchRequest
    >({
      query: ({ uploadGroupId, files }) => {
        const formData = new FormData();

        files.forEach((file) => {
          formData.append("files", file);
        });

        return {
          url: `/Dicom/uploads/${uploadGroupId}/files`,
          method: "POST",
          body: formData,
        };
      },
    }),
    getAvailablePacsServers: builder.query<PacsServer[], void>({
      query: () => ({
        url: "/PacsServers/available",
        method: "GET",
      }),
    }),
    sendDicomToPacs: builder.mutation<
      SendDicomToPacsResponse,
      SendDicomToPacsRequest
    >({
      query: (body) => ({
        url: "/dicom/pacs/send",
        method: "POST",
        body,
      }),
    }),
  }),
});

export const {
  useCreateUploadGroupMutation,
  useUploadDicomBatchMutation,
  useGetAvailablePacsServersQuery,
  useSendDicomToPacsMutation,
} = dicomApi;
