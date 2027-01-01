import { describe, expect, it } from "vitest";
import {
  filterQuestions,
  searchQuestions,
  withQuestionCount,
} from "./question-filter";
import { QUESTION_KINDS } from "./question-kinds";

const questions = [
  { majorId: null, track: "GENERAL" as const },
  { majorId: "ai", track: "GENERAL" as const },
  { majorId: "ios", track: "GENERAL" as const },
  { majorId: "ai", track: "GENERAL" as const },
  { majorId: "cloud", track: "SKILL" as const },
];
const [all] = QUESTION_KINDS;
const skill = QUESTION_KINDS.find(({ title }) => title === "기능반") ?? all;

describe("filterQuestions", () => {
  it("전공을 고르지 않았으면 종류만 본다", () => {
    expect(filterQuestions(questions, all, "")).toEqual(questions);
    expect(filterQuestions(questions, skill, "")).toEqual([questions[4]]);
  });

  it("전공을 고르면 공통 문항을 빼고 그 전공의 문항만 순서대로 준다", () => {
    expect(filterQuestions(questions, all, "ai")).toEqual([
      questions[1],
      questions[3],
    ]);
  });

  it("종류와 전공이 맞지 않으면 아무것도 주지 않는다", () => {
    expect(filterQuestions(questions, skill, "ai")).toEqual([]);
  });
});

describe("withQuestionCount", () => {
  it("전공마다 문항 수를 붙이고, 문항이 없으면 0을 붙인다", () => {
    const majors = [
      { majorId: "ai", name: "AI", track: "GENERAL" as const },
      { majorId: "iot", name: "IoT", track: "GENERAL" as const },
    ];
    expect(
      withQuestionCount(majors, questions).map(({ name }) => name),
    ).toEqual(["AI (2)", "IoT (0)"]);
  });
});

describe("searchQuestions", () => {
  const questions = [
    { text: "나는 사진을 정리하는 것이 좋다." },
    { text: "나는 AI가 답하는 방법이 궁금하다." },
  ];
  const find = (query: string) => searchQuestions(questions, query);

  it("찾는 말이 들어 있는 문항만 준다", () => {
    expect(find("사진")).toEqual([questions[0]]);
    expect(find("없는 말")).toEqual([]);
  });

  it("띄어쓰기와 대소문자가 달라도 찾는다", () => {
    expect(find("사진을정리")).toEqual([questions[0]]);
    expect(find(" ai가 ")).toEqual([questions[1]]);
  });

  it("아무것도 쓰지 않았으면 모두 준다", () => {
    expect(find("")).toEqual(questions);
    expect(find("  ")).toEqual(questions);
  });
});
