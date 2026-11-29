//centeralized API setup

import axios from "axios";
import qs from "qs";
import { demoAdapter, isDemoMode } from "./demoAdapter";

export const axiosInstance = axios.create({
  baseURL: import.meta.env.VITE_API_BASE_URL || "/api",
  withCredentials: true,
  paramsSerializer: (params) => qs.stringify(params, { arrayFormat: "repeat" }),
  ...(isDemoMode() ? { adapter: demoAdapter } : {}),
});
