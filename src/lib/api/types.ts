export type Tokens = { accessToken: string; refreshToken: string };

/** DataGSM에 정보가 없는 계정은 name이 null이다. */
export type MyInfo = { name: string | null; role: "USER" | "ADMIN" };

export type Track = "GENERAL" | "SKILL";

export type AdminMajor = {
  majorId: string;
  name: string;
  track: Track;
  /** 학생용 웹의 전공 상세에 나오는 긴 설명 */
  detail: string | null;
  seniorAdvice: string | null;
  /** 시간대가 없는 한국 시간 */
  updatedAt: string;
};

export type MajorTexts = { detail: string; seniorAdvice: string };

export type ErrorResponse = {
  status: number;
  code: string;
  message: string;
  errors: { field: string; reason: string }[];
};
