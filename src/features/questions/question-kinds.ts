import type { AdminQuestion } from "@/lib/api/types";

export type QuestionKind = {
  title: string;
  matches: (question: Pick<AdminQuestion, "majorId" | "track">) => boolean;
};

/** 문항 목록 위의 탭. 앞에 있는 것이 처음에 골라져 있다. */
export const QUESTION_KINDS: [QuestionKind, ...QuestionKind[]] = [
  { title: "전체", matches: () => true },
  { title: "공통", matches: ({ majorId }) => majorId === null },
  {
    title: "일반 전공",
    matches: ({ majorId, track }) => majorId !== null && track === "GENERAL",
  },
  {
    title: "기능반",
    matches: ({ majorId, track }) => majorId !== null && track === "SKILL",
  },
];
