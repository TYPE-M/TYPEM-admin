import { expect, it } from "vitest";
import { findRemovedItems } from "./removed-items";

const item = (itemId: string | null, text = "항목") => ({
  itemId,
  text,
  resource: null,
});

it("빠진 항목만 찾고, 고치거나 새로 추가한 항목은 세지 않는다", () => {
  const saved = [
    { title: "1", items: [item("a"), item("b")] },
    { title: "2", items: [item("c")] },
  ];
  const next = [
    { title: "1", items: [item("a", "고친 항목"), item(null)] },
    { title: "2", items: [item("c")] },
  ];

  expect(findRemovedItems(saved, next)).toEqual([item("b")]);
});
