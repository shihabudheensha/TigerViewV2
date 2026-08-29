import { api } from "../../services/api";
import type {
  CreateUploadGroupRequest,
  CreateUploadGroupResponse,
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
  }),
});

export const { useCreateUploadGroupMutation, useUploadDicomBatchMutation } =
  dicomApi;
