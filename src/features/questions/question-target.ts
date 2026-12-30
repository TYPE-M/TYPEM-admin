import type { MajorOption } from "@/features/majors/major-select";
import type { AdminQuestion } from "@/lib/api/types";
import { commonLabel } from "./common-label";
import { MAJOR_TAG_NAMES } from "./major-tag-names";

/** 문항의 대상으로 보여줄 이름. 성향 문항은 전공이 없어서 공통 문항의 이름을 준다. */
export function getTargetName(
  { majorId, track }: Pick<AdminQuestion, "majorId" | "track">,
  majors: MajorOption[],
): string {
  if (majorId === null) return commonLabel(track);
  return (
    MAJOR_TAG_NAMES[majorId] ??
    majors.find((major) => major.majorId === majorId)?.name ??
    majorId
  );
}
