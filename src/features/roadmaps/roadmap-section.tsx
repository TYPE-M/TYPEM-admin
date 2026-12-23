import { LoadFailed } from "@/components/ui/load-failed";
import { PageHeader } from "@/components/ui/page-header";
import { loadMajors } from "@/features/majors/load-majors";
import { loadRoadmap } from "./load-roadmap";
import { RoadmapEditor } from "./roadmap-editor";

export const ROADMAP_HEADER = {
  title: "로드맵",
  description: "단계를 고르고 항목을 추가하거나 고쳐요.",
};

/** majorId가 없으면 첫 번째 전공을 보여준다. */
export async function RoadmapSection({ majorId }: { majorId?: string }) {
  const majors = await loadMajors();
  const major = majorId
    ? majors?.find((item) => item.majorId === majorId)
    : majors?.[0];
  if (majors && !major) {
    return (
      <>
        <PageHeader {...ROADMAP_HEADER} />
        <p className="pt-8 text-body-m text-body">
          없는 전공이에요. 왼쪽 메뉴에서 로드맵을 다시 열어 주세요.
        </p>
      </>
    );
  }
  const saved = major && (await loadRoadmap(major.majorId));
  if (!majors || !major || !saved) {
    return (
      <>
        <PageHeader {...ROADMAP_HEADER} />
        <LoadFailed title="로드맵을 불러오지 못했어요" />
      </>
    );
  }
  // 긴 글은 이 화면에서 쓰지 않으므로 브라우저로 보내지 않는다.
  const options = majors.map(({ majorId, name, track }) => ({
    majorId,
    name,
    track,
  }));
  return (
    <RoadmapEditor
      key={major.majorId}
      description={ROADMAP_HEADER.description}
      majors={options}
      major={{ majorId: major.majorId, name: major.name, track: major.track }}
      saved={saved}
    />
  );
}
