import { Suspense, type ReactNode } from "react";
import type { Metadata } from "next";
import { LoadFailed } from "@/components/ui/load-failed";
import { PageHeader } from "@/components/ui/page-header";
import { Skeleton, SkeletonBox } from "@/components/ui/skeleton";
import { loadMajors } from "@/features/majors/load-majors";
import { MajorList } from "@/features/majors/major-list";

export const metadata: Metadata = { title: "전공 정보" };

export default function MajorsLayout({ children }: LayoutProps<"/majors">) {
  return (
    <div className="flex flex-col gap-8">
      <PageHeader
        title="전공 정보"
        description="전공 설명과 선배 조언을 고쳐요."
      />
      <Suspense fallback={<MajorsSkeleton />}>
        <Columns>{children}</Columns>
      </Suspense>
    </div>
  );
}

function MajorsSkeleton() {
  return (
    <Skeleton
      label="전공 정보를 불러오는 중"
      className="grid items-start gap-6 lg:grid-cols-[682fr_698fr]"
    >
      <SkeletonBox className="h-150" />
      <SkeletonBox className="hidden h-150 lg:block" />
    </Skeleton>
  );
}

async function Columns({ children }: { children: ReactNode }) {
  const majors = await loadMajors();
  if (!majors) return <LoadFailed title="전공 정보를 불러오지 못했어요" />;
  // 긴 글은 수정 화면에서만 쓰므로 브라우저로 보내지 않는다.
  const listed = majors.map(({ majorId, name, track, updatedAt }) => ({
    majorId,
    name,
    track,
    updatedAt,
  }));
  return (
    <div className="grid items-start gap-6 lg:grid-cols-[682fr_698fr]">
      <MajorList majors={listed} />
      {children}
    </div>
  );
}
