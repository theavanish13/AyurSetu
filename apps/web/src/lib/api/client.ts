import { createApiClient } from "@ayursetu/utils";

const API_BASE = process.env.NEXT_PUBLIC_API_URL || "http://localhost:4000/api/v1";

export const webApiClient = createApiClient({
  baseURL: API_BASE,
  timeout: 8000,
  enableCorrelationIds: true,
});

