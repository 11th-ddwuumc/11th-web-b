const configuredBaseUrl = process.env.NEXT_PUBLIC_API_BASE_URL?.trim();

function isLoopback(hostname: string) {
  return ["localhost", "127.0.0.1", "[::1]"].includes(hostname);
}

function apiBaseUrl() {
  const localPage = typeof window !== "undefined" && isLoopback(window.location.hostname);
  const value = configuredBaseUrl || (localPage ? "http://localhost:8080" : "");
  if (!value) {
    throw new ApiError("API_CONFIG", "서비스의 API 주소가 설정되지 않았어요.");
  }

  let url: URL;
  try {
    url = new URL(value);
  } catch {
    throw new ApiError("API_CONFIG", "서비스의 API 주소 형식이 올바르지 않아요.");
  }

  if (!["http:", "https:"].includes(url.protocol) || url.username || url.password || url.search || url.hash) {
    throw new ApiError("API_CONFIG", "서비스의 API 주소 형식이 올바르지 않아요.");
  }
  if (!localPage && (url.protocol !== "https:" || isLoopback(url.hostname))) {
    throw new ApiError("API_CONFIG", "배포된 화면에서 사용할 공개 HTTPS API 주소가 필요해요.");
  }

  return url.href.replace(/\/+$/, "");
}

export interface ApiResponse<T> {
  isSuccess: boolean;
  code: string;
  message: string;
  result: T;
}

export class ApiError extends Error {
  readonly code: string;
  constructor(code: string, message: string) { super(message); this.code = code; }
}

export async function apiRequest<T>(path: string, init?: RequestInit): Promise<T> {
  const url = `${apiBaseUrl()}${path}`;
  const headers = new Headers(init?.headers);
  if (init?.body != null && !headers.has("Content-Type")) {
    headers.set("Content-Type", "application/json");
  }

  let response: Response;
  try {
    response = await fetch(url, { ...init, headers });
  } catch {
    throw new ApiError("API_UNREACHABLE", "서버와 연결할 수 없어요. 잠시 후 다시 시도해 주세요.");
  }

  let body: unknown;
  try {
    body = await response.json();
  } catch {
    throw new ApiError(`HTTP${response.status}`, "서버 응답을 읽을 수 없어요.");
  }

  if (!response.ok) {
    const error = body as Partial<ApiResponse<null>> | null;
    throw new ApiError(error?.code || `HTTP${response.status}`, error?.message || "요청에 실패했습니다.");
  }
  return body as T;
}

export function authHeaders(): HeadersInit {
  const token = typeof window === "undefined" ? null : window.localStorage.getItem("accessToken");
  return token ? { Authorization: `Bearer ${token}` } : {};
}
