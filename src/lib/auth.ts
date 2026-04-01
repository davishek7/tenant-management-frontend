import { publicApi } from "./axios";
import type { LoginPayload } from "../types/authTypes";


export const authApi = {
  me: () => publicApi.get("/user/me"),
  login: (data: LoginPayload) => publicApi.post("/auth/login", data),
  logout: () => publicApi.post("/auth/logout"),
  refresh: () => publicApi.post("/auth/refresh"),
};