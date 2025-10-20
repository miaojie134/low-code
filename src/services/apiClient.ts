import axios from "axios";

export const apiClient = axios.create({
  baseURL: "/api",
  timeout: 10000
});

apiClient.interceptors.response.use(
  (response) => response,
  (error) => {
    // 统一错误抛出，调用方按需处理
    return Promise.reject(error);
  }
);

