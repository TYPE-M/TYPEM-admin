export type Tokens = { accessToken: string; refreshToken: string };

/** DataGSM에 정보가 없는 계정은 name이 null이다. */
export type MyInfo = { name: string | null; role: "USER" | "ADMIN" };

export type ErrorResponse = {
  status: number;
  code: string;
  message: string;
  errors: { field: string; reason: string }[];
};
