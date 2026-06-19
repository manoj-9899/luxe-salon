export interface ApiSuccessResponse<T> {
  success: true;
  data: T;
}

export interface ApiErrorResponse {
  success: false;
  error: {
    code: string;
    message: string;
    details?: Record<string, string[]>;
  };
}

export type ApiResponse<T> = ApiSuccessResponse<T> | ApiErrorResponse;

const NETWORK_ERROR: ApiErrorResponse = {
  success: false,
  error: {
    code: "NETWORK_ERROR",
    message: "Unable to reach the server. Check your connection and try again.",
  },
};

export async function submitToApi<T>(
  endpoint: string,
  payload: Record<string, unknown>
): Promise<ApiResponse<T>> {
  try {
    const response = await fetch(endpoint, {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify(payload),
    });

    const contentType = response.headers.get("content-type") ?? "";

    if (!contentType.includes("application/json")) {
      return {
        success: false,
        error: {
          code: "HTTP_ERROR",
          message: `Request failed (${response.status}). Please try again.`,
        },
      };
    }

    const json = (await response.json()) as ApiResponse<T>;

    if (!json || typeof json !== "object" || !("success" in json)) {
      return NETWORK_ERROR;
    }

    return json;
  } catch {
    return NETWORK_ERROR;
  }
}

export function getFieldErrors(
  details?: Record<string, string[]>
): Record<string, string> {
  if (!details) return {};
  return Object.fromEntries(
    Object.entries(details).map(([key, messages]) => [key, messages[0] ?? ""])
  );
}

export function getErrorMessage(response: ApiErrorResponse): string {
  if (response.error.details) {
    const first = Object.values(response.error.details)[0]?.[0];
    if (first) return first;
  }
  return response.error.message;
}

export function isServiceUnavailable(response: ApiErrorResponse): boolean {
  return response.error.code === "SERVICE_UNAVAILABLE";
}
