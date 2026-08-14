export interface S3PresignedUploadUrlRequestDto {
  fileName: string;
  size: number;
  contentType: string;
}

export interface PresignedUrlDtoPresignedUrlResponseDto {
  presignedUrl: string;
}
