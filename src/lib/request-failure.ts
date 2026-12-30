/** 서버 액션이 실패했을 때 주는 값. 관리자에게 보여줄 이유가 들어 있다. */
export type Failure = { failure: string };

/**
 * 서버 액션의 결과를 기다린다. 네트워크가 끊기면 액션이 값을 주지 못하고 던지므로,
 * 다른 실패와 똑같이 다룰 수 있게 이유를 담은 값으로 바꾼다.
 */
export function catchOffline<T>(request: Promise<T>): Promise<T | Failure> {
  return request.catch(() => ({ failure: "인터넷 연결을 확인해 주세요." }));
}
