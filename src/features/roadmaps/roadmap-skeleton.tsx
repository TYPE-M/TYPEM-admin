import { PageHeader } from "@/components/ui/page-header";
import { Skeleton, SkeletonBox } from "@/components/ui/skeleton";
import { ROADMAP_HEADER } from "./roadmap-section";

/** 로드맵의 머리글과 단계 목록, 수정 화면 자리 */
export function RoadmapSkeleton() {
  return (
    <div className="flex flex-col gap-8">
      <PageHeader {...ROADMAP_HEADER} />
      <Skeleton
        label="로드맵을 불러오는 중"
        className="grid items-start gap-6 lg:grid-cols-[682fr_698fr]"
      >
        <SkeletonBox className="h-100" />
        <SkeletonBox className="hidden h-150 lg:block" />
      </Skeleton>
    </div>
  );
}
