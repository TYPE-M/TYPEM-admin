import { MajorSelect, type MajorOption } from "@/features/majors/major-select";
import type { QuestionKind } from "./question-kinds";

/** 전공을 골라 그 전공의 문항만 보게 한다. 공통 문항은 전공이 없어서 보여주지 않는다. */
export function QuestionMajorFilter({
  kind,
  majors,
  majorId,
  onChange,
}: {
  kind: QuestionKind;
  majors: MajorOption[];
  /** 고르지 않았으면 빈 값 */
  majorId: string;
  onChange: (majorId: string) => void;
}) {
  const options = majors.filter(({ track }) => kind.tracks.includes(track));
  if (options.length === 0) return null;
  return (
    <div className="w-full sm:w-70">
      <MajorSelect
        label="전공으로 골라 보기"
        hideLabel
        allLabel="모든 전공"
        majors={options}
        value={majorId}
        onChange={onChange}
      />
    </div>
  );
}
