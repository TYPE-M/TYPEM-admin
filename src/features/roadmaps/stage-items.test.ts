import { expect, it } from "vitest";
import { moveItem, putItem, removeItem, replaceItems } from "./stage-items";

const item = (text: string) => ({ itemId: text, text, resource: null });

it("고른 단계의 항목만 바꾸고 다른 단계는 그대로 둔다", () => {
  const first = { title: "기초", items: [item("a")] };
  const second = { title: "기초", items: [item("b")] };
  const next = replaceItems([first, second], second, [item("c")]);
  expect(next[0]).toBe(first);
  expect(next[1]).toEqual({ title: "기초", items: [item("c")] });
});

it("새 항목은 맨 아래에 넣는다", () => {
  expect(putItem([item("a"), item("b")], "new", item("c"))).toEqual([
    item("a"),
    item("b"),
    item("c"),
  ]);
});

it("고친 항목은 원래 자리에 넣는다", () => {
  expect(putItem([item("a"), item("b")], 0, item("c"))).toEqual([
    item("c"),
    item("b"),
  ]);
});

it("고른 자리의 항목만 지운다", () => {
  expect(removeItem([item("a"), item("a"), item("b")], 1)).toEqual([
    item("a"),
    item("b"),
  ]);
});

it("항목을 위나 아래로 옮기고 나머지는 순서를 지킨다", () => {
  const items = [item("a"), item("b"), item("c")];
  expect(moveItem(items, 2, 1)).toEqual([item("a"), item("c"), item("b")]);
  expect(moveItem(items, 0, 1)).toEqual([item("b"), item("a"), item("c")]);
});

it("목록 밖으로는 옮기지 않는다", () => {
  const items = [item("a"), item("b")];
  expect(moveItem(items, 0, -1)).toBe(items);
  expect(moveItem(items, 1, 2)).toBe(items);
});
