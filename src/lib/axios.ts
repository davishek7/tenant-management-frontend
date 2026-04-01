import axios from "axios";
import { isLoggingOut } from "./authState";


export const publicApi = axios.create({
  baseURL: "/api",
  withCredentials: true
})

export const api = axios.create({
  baseURL: "/api",
  withCredentials: true,
  xsrfCookieName: undefined,
  xsrfHeaderName: undefined,
})

let isRefreshing = false;
let queue: ((tokenRefreshed: boolean) => void)[] = [];

import { redirect } from "react-router-dom";

api.interceptors.response.use(
  res => res,
  async error => {
    const original = error.config;

    // Skip auth routes
    if (
      original.url?.includes("/auth/login") ||
      original.url?.includes("/auth/register") ||
      original.url?.includes("/auth/refresh") ||
      original.url?.includes("/auth/logout")
    ) {
      return Promise.reject(error);
    }

    if (isLoggingOut) {
      throw redirect("/auth/login");
    }

    if (error.response?.status === 401 && !original._retry) {
      original._retry = true;

      if (isRefreshing) {
        return new Promise((resolve, reject) => {
          queue.push(ok => {
            ok ? resolve(api(original)) : reject(error);
          });
        });
      }

      isRefreshing = true;

      try {
        await publicApi.post("/auth/refresh");

        queue.forEach(cb => cb(true));
        queue = [];

        return api(original);
      } catch (err) {
        queue.forEach(cb => cb(false));
        queue = [];

        throw redirect("/auth/login");
      } finally {
        isRefreshing = false;
      }
    }

    if (error.response?.status === 401) {
      throw redirect("/auth/login");
    }

    return Promise.reject(error);
  }
);