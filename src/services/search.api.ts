import { apiClient } from "./api-client";
import type { SearchRequest, SearchResponse } from "@/types/search.types";

export const searchApi = {
  search: (params: SearchRequest) =>
    apiClient
      .get<SearchResponse>("/search", { params })
      .then((response) => response.data),

  searchByImage: (file: File) => {
    const formData = new FormData();
    formData.append("image", file);

    return apiClient
      .post<SearchResponse>("/search/image", formData)
      .then((response) => response.data);
  },
};
