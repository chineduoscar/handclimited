import Cookies from "js-cookie";

const API_BASE_URL =
  process.env.NEXT_PUBLIC_API_URL?.replace(/\/+$/, "") ||
  "http://localhost:3000/api";
const TOKEN_COOKIE = "hc_auth_token";

export class ApiError extends Error {
  constructor(message, status) {
    super(message);
    this.name = "ApiError";
    this.status = status;
  }
}

export function saveAuthToken(token) {
  Cookies.set(TOKEN_COOKIE, token, {
    expires: 1,
    path: "/",
    sameSite: "lax",
    secure: window.location.protocol === "https:",
  });
}

export function clearAuthToken() {
  Cookies.remove(TOKEN_COOKIE, { path: "/" });
}

export async function apiRequest(path, { body, headers, ...options } = {}) {
  const requestHeaders = new Headers(headers);
  const token = Cookies.get(TOKEN_COOKIE);

  requestHeaders.set("Accept", "application/json");
  if (body !== undefined) requestHeaders.set("Content-Type", "application/json");
  if (token) requestHeaders.set("Authorization", `Bearer ${token}`);

  const response = await fetch(`${API_BASE_URL}${path}`, {
    ...options,
    headers: requestHeaders,
    body: body === undefined ? undefined : JSON.stringify(body),
    cache: "no-store",
  });

  let payload;
  try {
    payload = await response.json();
  } catch {
    throw new Error("The API returned an invalid response.");
  }

  if (!response.ok || payload.status === false) {
    throw new ApiError(
      payload.error || payload.message || `Request failed (${response.status})`,
      response.status,
    );
  }

  return payload;
}
