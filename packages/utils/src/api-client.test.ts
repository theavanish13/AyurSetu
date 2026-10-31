/**
 * Automated Unit Tests for Centralized API Client & Axios Interceptor Pipeline
 * Subtask AYU-FE-006-05
 */

import {
  createApiClient,
  ApiError,
  apiGet,
  apiPost,
} from "./api-client";
import { AxiosHeaders, InternalAxiosRequestConfig } from "axios";

interface TestResult {
  name: string;
  passes: boolean;
  message?: string;
}

export async function runApiClientTests(): Promise<{
  total: number;
  passed: number;
  failed: number;
  results: TestResult[];
}> {
  const results: TestResult[] = [];

  const assert = (condition: boolean, name: string, message = "Assertion failed") => {
    results.push({
      name,
      passes: condition,
      message: condition ? "OK" : message,
    });
  };

  // 1. Test Client Initialization & Default Config (AYU-FE-006-01)
  const client = createApiClient({
    baseURL: "https://api.ayursetu.gov.in/api/v1",
    timeout: 10000,
  });
  assert(
    client.defaults.baseURL === "https://api.ayursetu.gov.in/api/v1",
    "Client Base URL Configuration",
    `Expected baseURL to match, got ${client.defaults.baseURL}`,
  );
  assert(
    client.defaults.timeout === 10000,
    "Client Timeout 10s Configuration",
    `Expected timeout 10000, got ${client.defaults.timeout}`,
  );
  assert(
    client.defaults.withCredentials === true,
    "Client withCredentials Enabled",
    "Expected withCredentials to be true for secure cookie transfer",
  );

  // 2. Test Request Interceptors (AYU-FE-006-02)
  let capturedToken = "initial-jwt-token-xyz";
  let capturedOrgId = "org-patanjali-manufacturing-001";

  const authClient = createApiClient({
    baseURL: "https://api.ayursetu.gov.in/api/v1",
    getAccessToken: () => capturedToken,
    getOrganizationId: () => capturedOrgId,
  });

  // Execute request interceptor on mock config
  const mockConfig: InternalAxiosRequestConfig = {
    headers: new AxiosHeaders(),
    method: "get",
    url: "/regulatory/applications",
  };

  const requestHandler = (authClient.interceptors.request as any).handlers[0].fulfilled as (
    cfg: InternalAxiosRequestConfig,
  ) => Promise<InternalAxiosRequestConfig>;
  const processedConfig = await requestHandler(mockConfig);

  assert(
    processedConfig.headers.Authorization === `Bearer ${capturedToken}`,
    "Bearer Token Injection",
    `Expected Authorization header to contain Bearer token, got ${processedConfig.headers.Authorization}`,
  );
  assert(
    processedConfig.headers["X-Organization-Id"] === capturedOrgId,
    "X-Organization-Id Header Injection",
    `Expected X-Organization-Id to match, got ${processedConfig.headers["X-Organization-Id"]}`,
  );
  assert(
    typeof processedConfig.headers["X-Correlation-Id"] === "string" &&
      String(processedConfig.headers["X-Correlation-Id"]).startsWith("corr_"),
    "X-Correlation-Id Header Generation",
    `Expected X-Correlation-Id starting with 'corr_', got ${processedConfig.headers["X-Correlation-Id"]}`,
  );
  assert(
    typeof processedConfig.headers["X-Client-Timestamp"] === "string",
    "X-Client-Timestamp ISO Header Injection",
    "Expected ISO timestamp header to be present",
  );

  // 3. Test Response Error Interceptor & ApiError Envelope Transformation (AYU-FE-006-04)
  let toastTitle = "";
  let toastDesc = "";
  let toastCorr = "";

  const errorClient = createApiClient({
    baseURL: "https://api.ayursetu.gov.in/api/v1",
    onErrorToast: (title, desc, corr) => {
      toastTitle = title;
      toastDesc = desc || "";
      toastCorr = corr || "";
    },
  });

  const responseErrorHandler = (errorClient.interceptors.response as any).handlers[0].rejected as (
    err: any,
  ) => Promise<any>;

  const mockErrorResponse = {
    config: {
      headers: { "X-Correlation-Id": "corr_test_error_123" },
      url: "/products/new",
    },
    response: {
      status: 400,
      headers: { "x-correlation-id": "corr_test_error_123" },
      data: {
        statusCode: 400,
        message: "Schedule E1 toxicological disclosure required",
        error: "Bad Request",
        correlationId: "corr_test_error_123",
        timestamp: "2026-10-31T12:00:00Z",
        details: [
          { field: "shodhanaProcess", message: "Shodhana validation missing for Vatsanābha" },
        ],
      },
    },
  };

  try {
    await responseErrorHandler(mockErrorResponse);
    assert(false, "ApiError Rejection", "Expected interceptor to reject with ApiError");
  } catch (err: unknown) {
    const isApiErr = err instanceof ApiError;
    assert(isApiErr, "ApiError Instance Check", "Expected error to be instance of ApiError");

    if (isApiErr) {
      assert(err.statusCode === 400, "ApiError Status Code 400", `Got ${err.statusCode}`);
      assert(
        err.message === "Schedule E1 toxicological disclosure required",
        "ApiError Message Unpacking",
        `Got ${err.message}`,
      );
      assert(
        err.correlationId === "corr_test_error_123",
        "ApiError Correlation ID Unpacking",
        `Got ${err.correlationId}`,
      );
    }

    assert(
      toastTitle === "Bad Request",
      "Toast Title Triggered",
      `Expected 'Bad Request', got '${toastTitle}'`,
    );
    assert(
      toastDesc === "Schedule E1 toxicological disclosure required",
      "Toast Description Triggered",
      `Expected description, got '${toastDesc}'`,
    );
    assert(
      toastCorr === "corr_test_error_123",
      "Toast Correlation ID Passed",
      `Expected 'corr_test_error_123', got '${toastCorr}'`,
    );
  }

  // 4. Test Silent Token Refresh & Request Queuing Mechanics (AYU-FE-006-03)
  let refreshCallCount = 0;
  let authFailureTriggered: boolean = false;
  const refreshedToken = "refreshed-jwt-token-999";

  const refreshClient = createApiClient({
    baseURL: "https://api.ayursetu.gov.in/api/v1",
    onRefreshToken: async () => {
      refreshCallCount++;
      return refreshedToken;
    },
    onAuthFailure: () => {
      authFailureTriggered = true;
    },
  });

  const refreshErrorHandler = (refreshClient.interceptors.response as any).handlers[0].rejected as (
    err: any,
  ) => Promise<any>;

  // Simulate 401 error on initial request
  let retryExecuted: boolean = false;
  let retryAuthHeader = "";

  refreshClient.defaults.adapter = async (cfg: any) => {
    retryExecuted = true;
    retryAuthHeader = cfg.headers?.Authorization || cfg.headers?.get?.("Authorization") || "";
    return {
      data: { success: true },
      status: 200,
      statusText: "OK",
      headers: {},
      config: cfg,
    };
  };

  const mockOriginalRequest = {
    headers: new AxiosHeaders({ Authorization: "Bearer expired-token" }),
    url: "/orders/my-orders",
    _retry: false,
  };

  const mock401Error = {
    config: mockOriginalRequest,
    response: {
      status: 401,
      data: { message: "Token expired", statusCode: 401 },
    },
  };

  // Trigger silent refresh
  const retryPromise = refreshErrorHandler(mock401Error);
  await retryPromise;

  assert(
    refreshCallCount === 1,
    "Silent Token Refresh Invocation",
    `Expected onRefreshToken to be called once, got ${refreshCallCount}`,
  );
  assert(
    Boolean(retryExecuted),
    "Original Request Replayed",
    "Expected original request to be replayed after refresh",
  );
  assert(
    retryAuthHeader === `Bearer ${refreshedToken}`,
    "Replayed Request Has Refreshed Token",
    `Expected Bearer ${refreshedToken}, got ${retryAuthHeader}`,
  );
  assert(
    mockOriginalRequest._retry === true,
    "Retry Flag Set on Request",
    "Expected _retry flag to be true to prevent infinite loops",
  );

  // 4b. Test Concurrent 401 Request Queuing (AYU-FE-006-03 & AYU-FE-006-05)
  let concurrentRefreshCalls = 0;
  const replayedUrls: string[] = [];

  const concurrentClient = createApiClient({
    baseURL: "https://api.ayursetu.gov.in/api/v1",
    onRefreshToken: async () => {
      concurrentRefreshCalls++;
      await new Promise((r) => setTimeout(r, 40));
      return "refreshed-concurrent-token-456";
    },
  });

  concurrentClient.defaults.adapter = async (cfg: any) => {
    replayedUrls.push(cfg.url);
    return {
      data: { success: true },
      status: 200,
      statusText: "OK",
      headers: {},
      config: cfg,
    };
  };

  const concurrentErrorHandler = (concurrentClient.interceptors.response as any).handlers[0].rejected as (
    err: any,
  ) => Promise<any>;

  const req1 = { headers: new AxiosHeaders(), url: "/orders/1", _retry: false };
  const req2 = { headers: new AxiosHeaders(), url: "/orders/2", _retry: false };
  const req3 = { headers: new AxiosHeaders(), url: "/orders/3", _retry: false };

  await Promise.all([
    concurrentErrorHandler({ config: req1, response: { status: 401 } }),
    concurrentErrorHandler({ config: req2, response: { status: 401 } }),
    concurrentErrorHandler({ config: req3, response: { status: 401 } }),
  ]);

  assert(
    concurrentRefreshCalls === 1,
    "Concurrent 401 Deduplication (Refresh called once)",
    `Expected onRefreshToken to be called only once, got ${concurrentRefreshCalls}`,
  );
  assert(
    replayedUrls.length === 3,
    "All Concurrent Requests Replayed",
    `Expected 3 replayed requests, got ${replayedUrls.length}`,
  );

  // 5. Test Auth Failure when Refresh Fails
  const failingRefreshClient = createApiClient({
    baseURL: "https://api.ayursetu.gov.in/api/v1",
    onRefreshToken: async () => {
      throw new Error("Refresh token expired");
    },
    onAuthFailure: () => {
      authFailureTriggered = true;
    },
  });

  const failingRefreshErrorHandler = (failingRefreshClient.interceptors.response as any).handlers[0].rejected as (
    err: any,
  ) => Promise<any>;

  const mockFailing401 = {
    config: {
      headers: { Authorization: "Bearer expired" },
      url: "/profile",
      _retry: false,
    },
    response: {
      status: 401,
      data: { message: "Unauthorized", statusCode: 401 },
    },
  };

  try {
    await failingRefreshErrorHandler(mockFailing401);
  } catch {
    // Expected to reject
  }

  assert(
    Boolean(authFailureTriggered),
    "Auth Failure Callback Triggered on Expired Refresh",
    "Expected onAuthFailure() to be called when refresh fails",
  );

  // 6. Test Envelope Unpacking Helpers (apiGet, apiPost)
  const mockEnvelopeClient = {
    get: async () => ({
      data: {
        statusCode: 200,
        data: { id: "item-100", formulation: "Chyawanprāsha" },
        timestamp: "2026-10-31T12:00:00Z",
      },
    }),
    post: async () => ({
      data: {
        statusCode: 201,
        data: { success: true, trackingNumber: "AYU-TRK-881" },
        timestamp: "2026-10-31T12:00:00Z",
      },
    }),
  };

  // @ts-expect-error mock client passed
  const getData = await apiGet<{ id: string; formulation: string }>(mockEnvelopeClient, "/items/100");
  assert(
    getData.formulation === "Chyawanprāsha",
    "apiGet Envelope Unpacking",
    `Expected 'Chyawanprāsha', got '${getData.formulation}'`,
  );

  // @ts-expect-error mock client passed
  const postData = await apiPost<{ success: boolean; trackingNumber: string }>(mockEnvelopeClient, "/orders", { qty: 2 });
  assert(
    postData.trackingNumber === "AYU-TRK-881",
    "apiPost Envelope Unpacking",
    `Expected 'AYU-TRK-881', got '${postData.trackingNumber}'`,
  );

  const passed = results.filter((r) => r.passes).length;
  const failed = results.filter((r) => !r.passes).length;

  return {
    total: results.length,
    passed,
    failed,
    results,
  };
}

// Standalone execution via tsx
if (require.main === module) {
  console.log("============================================================");
  console.log("AyurSetu Centralized API Client & Axios Interceptor Tests");
  console.log("============================================================\n");

  runApiClientTests()
    .then((summary) => {
      for (const res of summary.results) {
        const status = res.passes ? "PASS" : "FAIL";
        console.log(`[${status}] ${res.name}: ${res.message || "OK"}`);
      }

      console.log(`\nTotal: ${summary.total} | Passed: ${summary.passed} | Failed: ${summary.failed}`);
      if (summary.failed > 0) {
        console.error("API client test suite failed!");
        process.exit(1);
      } else {
        console.log("All API client & interceptor tests passed successfully!");
        process.exit(0);
      }
    })
    .catch((err) => {
      console.error("Unhandled test execution error:", err);
      process.exit(1);
    });
}
