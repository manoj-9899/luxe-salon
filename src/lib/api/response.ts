import { NextResponse } from "next/server";
import { ApiError } from "@/lib/api/errors";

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

export function jsonSuccess<T>(
  data: T,
  status = 200
): NextResponse<ApiSuccessResponse<T>> {
  return NextResponse.json({ success: true, data }, { status });
}

export function jsonError(error: ApiError): NextResponse<ApiErrorResponse> {
  return NextResponse.json(
    {
      success: false,
      error: {
        code: error.code,
        message: error.message,
        ...(error.details ? { details: error.details } : {}),
      },
    },
    { status: error.status }
  );
}

export function jsonFromUnknownError(error: unknown): NextResponse<ApiErrorResponse> {
  console.error("[api]", error);

  if (error instanceof ApiError) {
    return jsonError(error);
  }

  return jsonError(
    new ApiError("An unexpected error occurred. Please try again later.", {
      status: 500,
      code: "INTERNAL_ERROR",
    })
  );
}
