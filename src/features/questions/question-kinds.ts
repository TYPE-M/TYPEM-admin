import type { AdminQuestion, Track } from "@/lib/api/types";

export type QuestionKind = {
  title: string;
  matches: (question: Pick<AdminQuestion, "majorId" | "track">) => boolean;
  /** 이 종류의 문항이 있는 전공의 타입. 공통 문항은 전공이 없어서 비어 있다. */
  tracks: Track[];
};

/** 문항 목록 위의 탭. 앞에 있는 것이 처음에 골라져 있다. */
export const QUESTION_KINDS: [QuestionKind, ...QuestionKind[]] = [
  { title: "전체", matches: () => true, tracks: ["GENERAL", "SKILL"] },
  { title: "공통", matches: ({ majorId }) => majorId === null, tracks: [] },
  {
    title: "일반 전공",
    matches: ({ majorId, track }) => majorId !== null && track === "GENERAL",
    tracks: ["GENERAL"],
  },
  {
    title: "기능반",
    matches: ({ majorId, track }) => majorId !== null && track === "SKILL",
    tracks: ["SKILL"],
  },
];
