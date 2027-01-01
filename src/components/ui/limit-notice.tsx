import { checkCharacterLimit } from "@/lib/character-limit";

/** 최대 글자 수에 가까워지면 칸 아래에 나온다. */
export function LimitNotice({
  id,
  value,
  maxLength,
}: {
  /** 칸의 aria-describedby에 넣는 id */
  id: string;
  value: string;
  maxLength?: number;
}) {
  const limit = checkCharacterLimit(value.length, maxLength);
  return (
    <p
      id={id}
      className={`text-caption-m empty:hidden ${limit?.full ? "text-danger" : "text-caption"}`}
    >
      {limit && limit.label + (limit.full ? " · 더 쓸 수 없어요." : "")}
    </p>
  );
}
