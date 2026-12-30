import { expect, it } from "vitest";
import { QUESTION_KINDS } from "./question-kinds";

const questions = [
  { majorId: null, track: "GENERAL" as const },
  { majorId: null, track: "SKILL" as const },
  { majorId: "ai", track: "GENERAL" as const },
  { majorId: "cloud", track: "SKILL" as const },
];

it.each([
  ["전체", [0, 1, 2, 3]],
  ["공통", [0, 1]],
  ["일반 전공", [2]],
  ["기능반", [3]],
])("%s 탭에 맞는 문항만 고른다", (title, expected) => {
  const kind = QUESTION_KINDS.find((item) => item.title === title);
  expect(questions.filter((question) => kind?.matches(question))).toEqual(
    expected.map((index) => questions[index]),
  );
});

it("처음에는 모든 문항을 보여준다", () => {
  expect(QUESTION_KINDS[0].title).toBe("전체");
});

it("종류마다 알려준 타입이 실제로 나오는 전공 문항의 타입과 같다", () => {
  for (const { matches, tracks } of QUESTION_KINDS) {
    const found = questions
      .filter((question) => question.majorId !== null && matches(question))
      .map(({ track }) => track);
    expect(found).toEqual(tracks);
  }
});
