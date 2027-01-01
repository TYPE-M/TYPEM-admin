import { expect, it } from "vitest";
import { checkCharacterLimit } from "./character-limit";

it("여유가 있거나 제한이 없으면 알리지 않는다", () => {
  expect(checkCharacterLimit(0, 1000)).toBeNull();
  expect(checkCharacterLimit(799, 1000)).toBeNull();
  expect(checkCharacterLimit(5000, undefined)).toBeNull();
});

it("최대에 가까우면 지금 글자 수를 알린다", () => {
  expect(checkCharacterLimit(800, 1000)).toEqual({
    label: "1,000자 중 800자",
    full: false,
  });
});

it("최대만큼 쓰면 더 쓸 수 없다고 알린다", () => {
  expect(checkCharacterLimit(255, 255)?.full).toBe(true);
  // 서버에 이미 긴 글이 있으면 최대보다 길 수도 있다.
  expect(checkCharacterLimit(300, 255)?.full).toBe(true);
});
