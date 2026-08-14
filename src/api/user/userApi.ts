import axiosClient from "../common/axiosClient";
import type { CreateUserRequestDto } from "@/types/user";

export const userApi = {
  createUser: async (request: CreateUserRequestDto) => {
    const response = await axiosClient.post("/api/users", request);
    return response.data.data;
  },
};
