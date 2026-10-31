/**
 * AyurSetu Centralized API Client & Axios Interceptor Pipeline
 * 
 * Standardized in accordance with:
 * - AYU-BE-004: Standard Request Correlation & Tenant Headers
 * - AYU-BE-006: Standard API Envelope Serialization
 * - AYU-FE-006: Centralized HTTP Client, Silent Token Refresh & Error Toasting
 */

import axios, {
  AxiosInstance,
  AxiosRequestConfig,
  AxiosResponse,
  InternalAxiosRequestConfig,
  AxiosError,
} from "axios";

export interface ApiClientConfig {
  baseURL?: string;
  timeout?: number;
  withCredentials?: boolean;
  defaultHeaders?: Record<string, string>;
  getAccessToken?: () => string | null | Promise<string | null>;
  getOrganizationId?: () => string | null | Promise<string | null>;
  onRefreshToken?: () => Promise<string | null>;
  onAuthFailure?: () => void;
  onErrorToast?: (title: string, description?: string, correlationId?: string) => void;
  enableCorrelationIds?: boolean;
}

export interface ApiResponseEnvelope<T = unknown> {
  statusCode: number;
  message?: string;
  data: T;
  meta?: {
    total?: number;
    page?: number;
    limit?: number;
    totalPages?: number;
    [key: string]: unknown;
  };
  correlationId?: string;
  timestamp: string;
}

export interface ApiErrorEnvelope {
  statusCode: number;
  message: string | string[];
  error?: string;
  correlationId?: string;
  timestamp?: string;
  details?: Array<{ field?: string; message: string; code?: string }>;
}

export class ApiError extends Error {
  public readonly statusCode: number;
  public readonly errorTitle: string;
  public readonly correlationId?: string;
  public readonly timestamp?: string;
  public readonly details?: Array<{ field?: string; message: string; code?: string }>;

  constructor(envelopeOrStatus: ApiErrorEnvelope | number, message?: string) {
    let envelope: ApiErrorEnvelope;
    if (typeof envelopeOrStatus === "number") {
      envelope = {
        statusCode: envelopeOrStatus,
        message: message || "API Error",
      };
    } else {
      envelope = envelopeOrStatus;
    }

    const primaryMsg = Array.isArray(envelope.message)
      ? envelope.message.join(", ")
      : envelope.message || "An unexpected API error occurred";

    super(primaryMsg);
    this.name = "ApiError";
    this.statusCode = envelope.statusCode || 500;
    this.errorTitle = envelope.error || "API Error";
    this.correlationId = envelope.correlationId;
    this.timestamp = envelope.timestamp;
    this.details = envelope.details;

    Object.setPrototypeOf(this, ApiError.prototype);
  }
}

function setAuthHeader(headers: unknown, token: string) {
  if (!headers || typeof headers !== "object") return;
  const h = headers as Record<string, unknown> & { set?: (key: string, val: string) => void };
  if (typeof h.set === "function") {
    h.set("Authorization", `Bearer ${token}`);
  } else {
    h.Authorization = `Bearer ${token}`;
  }
}

interface QueuedRequest {
  resolve: (token: string | null) => void;
  reject: (error: unknown) => void;
}

/**
 * Creates a configured Axios client instance with standard correlation headers,
 * automatic Bearer token injection, multi-tenant isolation, silent refresh, and error toasts.
 */
export function createApiClient(config: ApiClientConfig = {}): AxiosInstance {
  const {
    baseURL = typeof window !== "undefined" && (window as unknown as { __ENV__?: { NEXT_PUBLIC_API_URL?: string } }).__ENV__?.NEXT_PUBLIC_API_URL
      ? (window as unknown as { __ENV__?: { NEXT_PUBLIC_API_URL?: string } }).__ENV__?.NEXT_PUBLIC_API_URL
      : process.env.NEXT_PUBLIC_API_URL || "http://localhost:3000/api/v1",
    timeout = 10000, // 10 seconds
    withCredentials = true,
    defaultHeaders = {},
    getAccessToken,
    getOrganizationId,
    onRefreshToken,
    onAuthFailure,
    onErrorToast,
    enableCorrelationIds = true,
  } = config;

  const instance = axios.create({
    baseURL,
    timeout,
    withCredentials,
    headers: {
      "Content-Type": "application/json",
      Accept: "application/json",
      "X-Client-Platform": "AyurSetu-Web",
      "X-Client-Version": "1.0.0",
      ...defaultHeaders,
    },
  });

  // State for silent refresh queuing
  let isRefreshing = false;
  let failedQueue: QueuedRequest[] = [];

  const processQueue = (error: unknown, token: string | null = null) => {
    failedQueue.forEach((promise) => {
      if (error) {
        promise.reject(error);
      } else {
        promise.resolve(token);
      }
    });
    failedQueue = [];
  };

  // =========================================================================
  // 1. Request Interceptor (AYU-FE-006-02)
  // Injects Bearer token, X-Organization-Id, and X-Correlation-Id
  // =========================================================================
  instance.interceptors.request.use(
    async (reqConfig: InternalAxiosRequestConfig) => {
      // 1. Inject unique correlation ID for end-to-end tracing
      if (enableCorrelationIds && !reqConfig.headers["X-Correlation-Id"]) {
        const corrId = `corr_${Date.now()}_${Math.random().toString(36).substring(2, 9)}`;
        reqConfig.headers["X-Correlation-Id"] = corrId;
      }

      // 2. Inject Client Timestamp
      reqConfig.headers["X-Client-Timestamp"] = new Date().toISOString();

      // 3. Inject Bearer JWT token if available and not explicitly provided
      if (getAccessToken && !reqConfig.headers.Authorization) {
        try {
          const token = await getAccessToken();
          if (token) {
            reqConfig.headers.Authorization = `Bearer ${token}`;
          }
        } catch {
          // Token retrieval failed, proceed without auth
        }
      }

      // 4. Inject Active Multi-Tenant Organization ID
      if (getOrganizationId && !reqConfig.headers["X-Organization-Id"]) {
        try {
          const orgId = await getOrganizationId();
          if (orgId) {
            reqConfig.headers["X-Organization-Id"] = orgId;
          }
        } catch {
          // Org retrieval failed
        }
      }

      return reqConfig;
    },
    (error) => Promise.reject(error),
  );

  // =========================================================================
  // 2. Response Interceptor (AYU-FE-006-03 & AYU-FE-006-04)
  // Handles Silent 401 Refresh Queue and Transforms Error Envelopes
  // =========================================================================
  instance.interceptors.response.use(
    (response: AxiosResponse) => {
      // Return response directly. Callers can access response.data or full envelope.
      return response;
    },
    async (error: AxiosError<ApiErrorEnvelope>) => {
      const originalRequest = error.config as InternalAxiosRequestConfig & {
        _retry?: boolean;
      };

      // 1. Check for 401 Unauthorized for Silent Refresh
      if (
        error.response?.status === 401 &&
        originalRequest &&
        !originalRequest._retry &&
        onRefreshToken &&
        !originalRequest.url?.includes("/auth/refresh") &&
        !originalRequest.url?.includes("/auth/login")
      ) {
        if (isRefreshing) {
          // Token refresh is in-flight, queue this request
          return new Promise<AxiosResponse>((resolve, reject) => {
            failedQueue.push({
              resolve: (token) => {
                if (token && originalRequest.headers) {
                  setAuthHeader(originalRequest.headers, token);
                }
                resolve(instance(originalRequest));
              },
              reject: (err) => {
                reject(err);
              },
            });
          });
        }

        originalRequest._retry = true;
        isRefreshing = true;

        try {
          const newToken = await onRefreshToken();

          if (newToken) {
            if (originalRequest.headers) {
              setAuthHeader(originalRequest.headers, newToken);
            }
            processQueue(null, newToken);
            return instance(originalRequest);
          } else {
            // Refresh returned null
            processQueue(new Error("Session expired"), null);
            if (onAuthFailure) onAuthFailure();
            return Promise.reject(error);
          }
        } catch (refreshErr) {
          processQueue(refreshErr, null);
          if (onAuthFailure) onAuthFailure();
          return Promise.reject(refreshErr);
        } finally {
          isRefreshing = false;
        }
      }

      // 2. Transform API Error into structured ApiError & Toast (AYU-FE-006-04)
      const envelope = error.response?.data;
      const correlationId =
        envelope?.correlationId ||
        (error.response?.headers?.["x-correlation-id"] as string) ||
        (originalRequest?.headers?.["X-Correlation-Id"] as string);

      const apiError = new ApiError({
        statusCode: error.response?.status || 500,
        message: envelope?.message || error.message || "An unexpected error occurred",
        error: envelope?.error || error.name || "Network Error",
        correlationId,
        timestamp: envelope?.timestamp || new Date().toISOString(),
        details: envelope?.details,
      });

      // 3. Trigger User-Facing Error Toast if configured
      if (onErrorToast && error.response?.status !== 401) {
        let toastTitle = apiError.errorTitle;
        let toastDescription = apiError.message;

        if (apiError.statusCode === 403) {
          toastTitle = "Access Restricted";
          toastDescription = "You do not have permission for this tenant organization.";
        } else if (apiError.statusCode === 404) {
          toastTitle = "Record Not Found";
        } else if (apiError.statusCode === 429) {
          toastTitle = "Rate Limit Exceeded";
          toastDescription = "Too many requests. Please slow down and try again.";
        } else if (apiError.statusCode >= 500) {
          toastTitle = "Statutory System Error";
          toastDescription = `An unexpected server error occurred. Support correlation ID: ${correlationId || "N/A"}`;
        }

        onErrorToast(toastTitle, toastDescription, correlationId);
      }

      return Promise.reject(apiError);
    },
  );

  return instance;
}

/**
 * Standard typed HTTP convenience wrappers
 */
export async function apiGet<T>(
  client: AxiosInstance,
  url: string,
  config?: AxiosRequestConfig,
): Promise<T> {
  const response = await client.get<ApiResponseEnvelope<T> | T>(url, config);
  const data = response.data;
  if (data && typeof data === "object" && "data" in data) {
    return (data as ApiResponseEnvelope<T>).data;
  }
  return data as T;
}

export async function apiPost<T, B = unknown>(
  client: AxiosInstance,
  url: string,
  body?: B,
  config?: AxiosRequestConfig,
): Promise<T> {
  const response = await client.post<ApiResponseEnvelope<T> | T>(url, body, config);
  const data = response.data;
  if (data && typeof data === "object" && "data" in data) {
    return (data as ApiResponseEnvelope<T>).data;
  }
  return data as T;
}

export async function apiPut<T, B = unknown>(
  client: AxiosInstance,
  url: string,
  body?: B,
  config?: AxiosRequestConfig,
): Promise<T> {
  const response = await client.put<ApiResponseEnvelope<T> | T>(url, body, config);
  const data = response.data;
  if (data && typeof data === "object" && "data" in data) {
    return (data as ApiResponseEnvelope<T>).data;
  }
  return data as T;
}

export async function apiPatch<T, B = unknown>(
  client: AxiosInstance,
  url: string,
  body?: B,
  config?: AxiosRequestConfig,
): Promise<T> {
  const response = await client.patch<ApiResponseEnvelope<T> | T>(url, body, config);
  const data = response.data;
  if (data && typeof data === "object" && "data" in data) {
    return (data as ApiResponseEnvelope<T>).data;
  }
  return data as T;
}

export async function apiDelete<T>(
  client: AxiosInstance,
  url: string,
  config?: AxiosRequestConfig,
): Promise<T> {
  const response = await client.delete<ApiResponseEnvelope<T> | T>(url, config);
  const data = response.data;
  if (data && typeof data === "object" && "data" in data) {
    return (data as ApiResponseEnvelope<T>).data;
  }
  return data as T;
}

export default createApiClient;
