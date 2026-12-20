import axiosInstance from "./AxiosInstance";
export async function loginUser(credentials) {
  const response = await axiosInstance.post(
    "/auth/login",
    credentials
  );

  return response.data;
}
export async function registerUser(data) {
  const response = await axiosInstance.post(
    "/users/add",
    data
  );

  return response.data;
}