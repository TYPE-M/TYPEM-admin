import { describe, expect, it } from "vitest";
import type { RoadmapItem } from "@/lib/api/types";
import { isAlreadySaved, isSameRoadmap } from "./same-roadmap";

const item = (itemId: string | null, text = "항목"): RoadmapItem => ({
  itemId,
  text,
  resource: null,
});
const stage = (...items: RoadmapItem[]) => ({ title: "기초", items });

describe("isSameRoadmap", () => {
  it("내용이 같으면 다른 객체여도 같다고 본다", () => {
    expect(isSameRoadmap([stage(item("a"))], [stage(item("a"))])).toBe(true);
  });

  it("글, 순서, 추천 자료 중 하나라도 다르면 다르다고 본다", () => {
    const base = [stage(item("a"), item("b"))];
    const resource = { title: "문서", url: "https://example.com" };
    expect(isSameRoadmap(base, [stage(item("a", "새 글"), item("b"))])).toBe(
      false,
    );
    expect(isSameRoadmap(base, [stage(item("b"), item("a"))])).toBe(false);
    expect(
      isSameRoadmap(base, [stage({ ...item("a"), resource }, item("b"))]),
    ).toBe(false);
  });
});

describe("isAlreadySaved", () => {
  it("서버가 새 항목에 id를 붙였어도 내용이 같으면 저장된 것으로 본다", () => {
    expect(
      isAlreadySaved(
        [stage(item("a"), item("b", "새 항목"))],
        [stage(item("a"), item(null, "새 항목"))],
      ),
    ).toBe(true);
  });

  it("원래 있던 항목의 id가 다르면 저장되지 않은 것으로 본다", () => {
    expect(isAlreadySaved([stage(item("b"))], [stage(item("a"))])).toBe(false);
  });

  it("서버에 항목이 더 있거나 모자라면 저장되지 않은 것으로 본다", () => {
    const next = [stage(item("a"), item(null))];
    expect(isAlreadySaved([stage(item("a"))], next)).toBe(false);
    expect(isAlreadySaved([stage(item("a"), item("b"), item("c"))], next)).toBe(
      false,
    );
  });
});
