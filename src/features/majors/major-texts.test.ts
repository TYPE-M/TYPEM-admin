import { expect, it } from "vitest";
import { isSameTexts, readTexts } from "./major-texts";

it("없는 글은 빈 글로 본다", () => {
  expect(readTexts({ detail: null, seniorAdvice: null })).toEqual({
    detail: "",
    seniorAdvice: "",
  });
});

it("관리자가 고치는 글만 꺼낸다", () => {
  const major = { detail: "설명", seniorAdvice: "조언", name: "AI" };
  expect(readTexts(major)).toEqual({ detail: "설명", seniorAdvice: "조언" });
});

it("설명과 조언이 모두 같아야 같은 글로 본다", () => {
  const texts = { detail: "설명", seniorAdvice: "조언" };
  expect(isSameTexts(texts, { ...texts })).toBe(true);
  expect(isSameTexts(texts, { ...texts, detail: "새 설명" })).toBe(false);
  expect(isSameTexts(texts, { ...texts, seniorAdvice: "" })).toBe(false);
});
