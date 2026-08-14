import type {
  PresignedUrlDtoPresignedUrlResponseDto,
  S3PresignedUploadUrlRequestDto,
} from "@/types/awsS3";
import axiosClient from "./axiosClient";

export const awsS3Api = {
  getPresignedUrl: async (
    request: S3PresignedUploadUrlRequestDto,
  ): Promise<PresignedUrlDtoPresignedUrlResponseDto> => {
    const response = await axiosClient.post("/api/presigned-url", request);
    return response.data.data;
  },

  uploadFile: async (presignedUrl: string, file: File) => {
    const response = await axiosClient.put(presignedUrl, file, {
      headers: {
        "Content-Type": file.type,
      },
    });
    return response;
  },
};
