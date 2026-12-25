import "server-only";
import type { ErrorResponse } from "./types";

const API_PREFIX = "/api/v1";

/** 서버의 응답을 기다리는 시간. 넘으면 다른 오류처럼 실패한다. */
export const TIMEOUT_MS = {
  read: 10_000,
  /** 저장하거나 토큰을 바꾸는 요청. 중간에 끊으면 서버가 끝냈는지 알 수 없어서 더 기다린다. */
  write: 25_000,
};

export class ApiError extends Error {
  constructor(
    readonly status: number,
    readonly code: string,
    message: string,
  ) {
    super(message);
    this.name = "ApiError";
  }
}

/**
 * TYPEM-server를 호출한다. path는 /api/v1 뒤의 경로다. 서버가 오류로 답하면 ApiError를 던진다.
 * 서버에 연결하지 못하거나 시간이 넘으면 fetch의 에러를 그대로 던진다.
 */
export async function apiFetch<T>(
  path: string,
  init?: RequestInit,
): Promise<T> {
  const baseUrl = process.env.API_BASE_URL;
  if (!baseUrl) throw new Error("API_BASE_URL 환경 변수가 없습니다.");

  const response = await fetch(`${baseUrl}${API_PREFIX}${path}`, {
    ...init,
    signal: AbortSignal.timeout(
      init?.method ? TIMEOUT_MS.write : TIMEOUT_MS.read,
    ),
  });
  if (!response.ok) throw await toApiError(response);
  // 저장 요청은 본문 없이 성공할 수 있다.
  const body = await response.text();
  return (body ? JSON.parse(body) : undefined) as T;
}

export function post<T>(
  path: string,
  body?: object,
  headers?: Record<string, string>,
): Promise<T> {
  return send("POST", path, body, headers);
}

export function patch<T>(
  path: string,
  body: object,
  headers?: Record<string, string>,
): Promise<T> {
  return send("PATCH", path, body, headers);
}

function send<T>(
  method: string,
  path: string,
  body: object = {},
  headers?: Record<string, string>,
): Promise<T> {
  return apiFetch<T>(path, {
    method,
    headers: { "Content-Type": "application/json", ...headers },
    body: JSON.stringify(body),
  });
}

export function put<T>(
  path: string,
  body: object,
  headers?: Record<string, string>,
): Promise<T> {
  return send("PUT", path, body, headers);
}

/** 로그인한 사용자로 요청할 때 붙이는 헤더 */
export function bearer(accessToken: string) {
  return { Authorization: `Bearer ${accessToken}` };
}

/** 프록시가 준 HTML처럼 공통 에러 형식이 아닌 응답도 ApiError로 바꾼다. */
async function toApiError(response: Response): Promise<ApiError> {
  const body: Partial<ErrorResponse> | null = await response
    .json()
    .catch(() => null);
  return new ApiError(
    response.status,
    body?.code ?? "UNKNOWN",
    body?.message ?? "서버에 문제가 발생했습니다.",
  );
}
