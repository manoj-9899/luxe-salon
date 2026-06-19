import { requireAdminApi } from "@/lib/auth/rbac";
import { uploadMediaFile } from "@/lib/admin/storage";
import { ApiError } from "@/lib/api/errors";
import { jsonFromUnknownError, jsonSuccess } from "@/lib/api/response";

export async function POST(request: Request) {
  try {
    await requireAdminApi();
    const form = await request.formData();
    const file = form.get("file");
    const folder = form.get("folder");

    if (!(file instanceof File)) {
      throw new ApiError("No file provided", { status: 400, code: "VALIDATION_ERROR" });
    }

    const folderName =
      folder === "services" || folder === "gallery" || folder === "staff"
        ? folder
        : "gallery";

    const result = await uploadMediaFile(folderName, file);
    return jsonSuccess(result);
  } catch (error) {
    return jsonFromUnknownError(error);
  }
}
