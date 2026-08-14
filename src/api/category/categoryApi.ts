import axiosClient from "@/api/common/axiosClient";
import type {
  CategoryListDto,
  CategoryListSearchRequestDto,
} from "@/types/category";

export const categoryApi = {
  getAllCategories: async (
    queryParams: CategoryListSearchRequestDto,
  ): Promise<CategoryListDto[]> => {
    const response = await axiosClient.get("/api/categories/all", {
      params: queryParams,
    });
    return response.data.data;
  },
};
