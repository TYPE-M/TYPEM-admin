import { Icon } from "./icon";

/** 목록에서 찾을 말을 쓰는 칸. 쓰는 대로 바로 찾는다. */
export function SearchField({
  label,
  value,
  onChange,
}: {
  /** 칸이 비었을 때 보이고, 화면 읽기 프로그램에는 칸의 이름이 된다. */
  label: string;
  value: string;
  onChange: (value: string) => void;
}) {
  return (
    <div className="relative">
      <Icon
        name="search"
        className="pointer-events-none absolute top-4 left-4 text-caption"
      />
      <input
        type="search"
        aria-label={label}
        placeholder={label}
        value={value}
        onChange={(event) => onChange(event.target.value)}
        className="h-14 w-full rounded-md border border-default bg-subtle pr-4 pl-12 text-input shadow-inset"
      />
    </div>
  );
}
