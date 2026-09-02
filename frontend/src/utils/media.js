/**
 * Formats a media or static file path into a full accessible URL.
 * Supports relative path strings, full http/https URLs, and missing values.
 */
export const getMediaUrl = (path) => {
  if (!path) return "";

  // If path is already an absolute URL (e.g. cloud storage or external link)
  if (path.startsWith("http://") || path.startsWith("https://")) {
    return path;
  }

  const apiBase = import.meta.env.VITE_API_BASE_URL || "http://127.0.0.1:8000/api/";
  
  // Extract host base URL (e.g., "http://127.0.0.1:8000" from "http://127.0.0.1:8000/api/")
  const origin = apiBase.replace(/\/api\/?$/, "");

  const cleanPath = path.startsWith("/") ? path : `/${path}`;
  
  // Handle paths that already include /media/ or media uploads
  if (cleanPath.startsWith("/media/")) {
    return `${origin}${cleanPath}`;
  }

  return `${origin}/media${cleanPath}`;
};
