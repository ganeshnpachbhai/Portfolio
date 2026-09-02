/**
 * Formats a media or static file path into a full accessible URL.
 * Supports relative path strings, full http/https URLs, and missing values.
 */
export const getMediaUrl = (path) => {
  if (!path) return "";

  const apiBase =
    import.meta.env.VITE_API_URL ||
    import.meta.env.VITE_API_BASE_URL ||
    "http://127.0.0.1:8000/api/";

  // Extract host base URL (e.g., "https://portfolio-g90s.onrender.com" from "https://portfolio-g90s.onrender.com/api/")
  const origin = apiBase.replace(/\/api\/?$/, "");

  let processPath = path;

  // If DRF serialized URL with localhost / 127.0.0.1, strip local domain to rewrite to current API origin
  if (processPath.startsWith("http://127.0.0.1:8000") || processPath.startsWith("http://localhost:8000")) {
    processPath = processPath.replace(/^http:\/\/(127\.0\.0\.1|localhost):8000/, "");
  }

  // If path is already an external absolute URL (e.g. Cloudinary or external link)
  if (processPath.startsWith("http://") || processPath.startsWith("https://")) {
    return processPath;
  }

  const cleanPath = processPath.startsWith("/") ? processPath : `/${processPath}`;

  // Handle paths that already include /media/ or media uploads
  if (cleanPath.startsWith("/media/")) {
    return `${origin}${cleanPath}`;
  }

  return `${origin}/media${cleanPath}`;
};

