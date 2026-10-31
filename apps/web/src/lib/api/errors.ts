import { ApiError } from "@ayursetu/utils";

/** Human-readable message for an API failure, distinguishing "server unreachable" from validation errors. */
export function describeApiError(err: unknown): { message: string; offline: boolean } {
  if (err instanceof ApiError) {
    // Requests that never got a response are reported as 500 with the Axios error name.
    const offline =
      (err.statusCode >= 502 && err.statusCode <= 504) ||
      err.errorTitle === "AxiosError" ||
      /network error|timeout/i.test(err.message);
    return {
      message: offline ? "We couldn’t reach the AyurSetu servers. Check your connection and try again." : err.message,
      offline,
    };
  }
  return { message: "We couldn’t reach the AyurSetu servers. Check your connection and try again.", offline: true };
}
