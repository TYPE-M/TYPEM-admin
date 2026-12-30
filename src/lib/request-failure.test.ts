import { expect, it } from "vitest";
import { catchOffline } from "./request-failure";

it("응답을 받으면 결과를 그대로 준다", async () => {
  await expect(catchOffline(Promise.resolve("saved"))).resolves.toBe("saved");
});

it("서버가 알려준 실패 이유를 바꾸지 않는다", async () => {
  const result = { failure: "관리자만 고칠 수 있어요." };
  await expect(catchOffline(Promise.resolve(result))).resolves.toBe(result);
});

it("네트워크가 끊겨 던져지면 인터넷을 확인하라고 알려준다", async () => {
  await expect(
    catchOffline(Promise.reject(new TypeError("Failed to fetch"))),
  ).resolves.toEqual({ failure: "인터넷 연결을 확인해 주세요." });
});
