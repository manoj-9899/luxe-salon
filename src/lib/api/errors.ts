import { ZodError } from "zod";

export class ApiError extends Error {
  readonly status: number;
  readonly code: string;
  readonly details?: Record<string, string[]>;

  constructor(
    message: string,
    options: {
      status?: number;
      code?: string;
      details?: Record<string, string[]>;
    } = {}
  ) {
    super(message);
    this.name = "ApiError";
    this.status = options.status ?? 500;
    this.code = options.code ?? "INTERNAL_ERROR";
    this.details = options.details;
  }
}

export function validationErrorFromZod(error: ZodError): ApiError {
  const details: Record<string, string[]> = {};

  for (const issue of error.issues) {
    const path = issue.path.join(".") || "form";
    if (!details[path]) details[path] = [];
    details[path].push(issue.message);
  }

  return new ApiError("Validation failed", {
    status: 422,
    code: "VALIDATION_ERROR",
    details,
  });
}

export function isApiError(error: unknown): error is ApiError {
  return error instanceof ApiError;
}
