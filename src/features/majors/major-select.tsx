import { useId } from "react";
import { Icon } from "@/components/ui/icon";
import type { AdminMajor } from "@/lib/api/types";
import { TRACKS } from "@/lib/tracks";

export type MajorOption = Pick<AdminMajor, "majorId" | "name" | "track">;

export function MajorSelect({
  label,
  hideLabel = false,
  majors,
  value,
  onChange,
  disabled = false,
  allLabel,
  hint,
}: {
  label: string;
  /** 화면 읽기 프로그램에만 이름을 알린다. */
  hideLabel?: boolean;
  majors: MajorOption[];
  value: string;
  onChange: (majorId: string) => void;
  disabled?: boolean;
  /** 있으면 전공을 가리지 않는 항목을 맨 위에 이 이름으로 둔다. 고르면 빈 값을 준다. */
  allLabel?: string;
  hint?: string;
}) {
  const id = useId();
  const groups = TRACKS.map(({ track, label }) => ({
    track,
    label,
    options: majors.filter((major) => major.track === track),
  })).filter(({ options }) => options.length > 0);
  return (
    <div className="flex flex-col gap-2">
      <label htmlFor={id} className={hideLabel ? "sr-only" : "text-label-s"}>
        {label}
      </label>
      <div className="relative">
        <select
          id={id}
          aria-describedby={hint && `${id}-hint`}
          value={value}
          onChange={(event) => onChange(event.target.value)}
          disabled={disabled}
          required={!allLabel}
          className="peer select-list h-14 w-full cursor-pointer rounded-md border border-default bg-subtle pr-14 pl-4 text-input shadow-inset disabled:cursor-default disabled:text-caption"
        >
          {allLabel ? (
            <option value="">{allLabel}</option>
          ) : (
            <option value="" disabled hidden>
              전공을 골라 주세요
            </option>
          )}
          {groups.map(({ track, label, options }) => (
            <optgroup key={track} label={label}>
              {options.map((major) => (
                <option key={major.majorId} value={major.majorId}>
                  {major.name}
                </option>
              ))}
            </optgroup>
          ))}
        </select>
        <Icon
          name="chevron-down"
          className="pointer-events-none absolute top-4 right-4 transition-[rotate] duration-300 peer-open:rotate-180 motion-reduce:transition-none"
        />
      </div>
      {hint && (
        <p id={`${id}-hint`} className="text-caption-m text-caption">
          {hint}
        </p>
      )}
    </div>
  );
}
