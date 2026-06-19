/**
 * Validates a same-origin redirect path. Blocks open redirects such as `//evil.com`.
 */
export function safeRedirectPath(
  next: string | null | undefined,
  fallback = "/admin"
): string {
  if (!next || typeof next !== "string") return fallback;

  const path = next.trim();
  if (!path.startsWith("/") || path.startsWith("//")) return fallback;
  if (path.includes("://") || path.includes("\\") || /[\0\r\n]/.test(path)) {
    return fallback;
  }

  let decoded = path;
  try {
    decoded = decodeURIComponent(path);
  } catch {
    return fallback;
  }

  if (decoded.startsWith("//") || decoded.includes("://")) return fallback;

  try {
    const parsed = new URL(path, "https://same-origin.local");
    if (parsed.origin !== "https://same-origin.local") return fallback;
    if (parsed.pathname.startsWith("//")) return fallback;
  } catch {
    return fallback;
  }

  return path;
}
