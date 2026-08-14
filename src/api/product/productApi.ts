import type {
  ProductCreateRequestDto,
  ProductCreateResponseDto,
  ProductListDto,
  ProductListSearchRequestDto,
  ProductDto,
  ProductUpdateRequestDto,
  ProductUpdateResponseDto,
} from "@/types/product";
import axiosClient from "../common/axiosClient";
import type { OffsetPage } from "@/types/common";

export const productApi = {
  // 상품 생성
  createProduct: async (
    request: ProductCreateRequestDto,
  ): Promise<ProductCreateResponseDto> => {
    const response = await axiosClient.post("/api/products", request);
    return response.data.data;
  },

  // 상품 조회
  getProduct: async (productId: string): Promise<ProductDto> => {
    const response = await axiosClient.get(`/api/products/${productId}`);
    return response.data.data;
  },

  // 상품 목록 조회
  getProductList: async (
    request: ProductListSearchRequestDto,
  ): Promise<OffsetPage<ProductListDto>> => {
    const response = await axiosClient.get("/api/products", {
      params: request,
    });
    return response.data.data;
  },

  // 상품 수정
  updateProduct: async (
    productId: string,
    request: ProductUpdateRequestDto,
  ): Promise<ProductUpdateResponseDto> => {
    const response = await axiosClient.put(
      `/api/products/${productId}`,
      request,
    );
    return response.data.data;
  },

  // 상품 삭제
  deleteProduct: async (productId: string): Promise<void> => {
    await axiosClient.delete(`/api/products/${productId}`);
  },
};
