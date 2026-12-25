export type Tokens = { accessToken: string; refreshToken: string };

/** DataGSM에 정보가 없는 계정은 name이 null이다. */
export type MyInfo = { name: string | null; role: "USER" | "ADMIN" };

export type Track = "GENERAL" | "SKILL";

export type AdminMajor = {
  majorId: string;
  name: string;
  track: Track;
  /** 한 줄 소개 */
  description: string | null;
  /** 학생용 웹의 전공 상세에 나오는 긴 설명 */
  detail: string | null;
  coreSkills: string[];
  seniorAdvice: string | null;
  /** 시간대가 없는 한국 시간 */
  updatedAt: string;
  /** 저장할 때 그대로 보내면 그 사이 바뀌었는지 서버가 확인한다. */
  version: number;
};

export type MajorTexts = { detail: string; seniorAdvice: string };

export type AdminQuestion = {
  questionId: string;
  text: string;
  track: Track;
  /** 성향 문항은 null이다. 성향 문항은 문장만 고칠 수 있다. */
  majorId: string | null;
  /** 꺼진 문항은 새 검사에 나오지 않는다. */
  active: boolean;
};

export type QuestionChanges = Partial<{
  text: string;
  active: boolean;
}>;

export type RoadmapItem = {
  /** 아직 저장하지 않은 새 항목이면 null */
  itemId: string | null;
  text: string;
  /** 추천 자료 */
  resource: { title: string; url: string } | null;
};

export type RoadmapStage = { title: string; items: RoadmapItem[] };

export type Roadmap = {
  /** 저장할 때 그대로 보내면 그 사이 바뀌었는지 서버가 확인한다. */
  version: number;
  stages: RoadmapStage[];
};

export type ErrorResponse = {
  status: number;
  code: string;
  message: string;
  errors: { field: string; reason: string }[];
};
