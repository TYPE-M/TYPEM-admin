import { expect, it } from "vitest";
import { getTargetName } from "./question-target";

const majors = [
  { majorId: "ai", name: "AI", track: "GENERAL" as const },
  { majorId: "frontend", name: "프론트엔드", track: "GENERAL" as const },
];

it("성향 문항은 어느 쪽 공통 문항인지 알려준다", () => {
  expect(getTargetName({ majorId: null, track: "GENERAL" }, majors)).toBe(
    "공통 · 일반 전공",
  );
  expect(getTargetName({ majorId: null, track: "SKILL" }, majors)).toBe(
    "공통 · 기능반",
  );
});

it("전공 문항은 전공 이름을 주고, 배지용 이름이 있으면 그 이름을 쓴다", () => {
  expect(getTargetName({ majorId: "ai", track: "GENERAL" }, majors)).toBe("AI");
  expect(getTargetName({ majorId: "frontend", track: "GENERAL" }, majors)).toBe(
    "Frontend",
  );
});

it("목록에 없는 전공이면 id를 그대로 보여준다", () => {
  expect(getTargetName({ majorId: "new", track: "SKILL" }, majors)).toBe("new");
});
