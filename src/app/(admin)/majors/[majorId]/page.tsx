import { Suspense } from "react";
import Link from "next/link";
import { CARD } from "@/components/ui/card";
import { Skeleton, SkeletonBox } from "@/components/ui/skeleton";
import { loadMajors } from "@/features/majors/load-majors";
import { MajorForm } from "@/features/majors/major-form";
import { readTexts } from "@/features/majors/major-texts";
import { ROUTES } from "@/lib/routes";

type Props = PageProps<"/majors/[majorId]">;

export default function MajorPage({ params }: Props) {
  return (
    <div className="flex min-w-0 flex-col gap-4">
      <Link
        href={ROUTES.majors}
        className="self-start text-label-l text-brand lg:hidden"
      >
        전공 목록으로
      </Link>
      <Suspense
        fallback={
          <Skeleton label="전공을 불러오는 중" className="h-150">
            <SkeletonBox className="h-full" />
          </Skeleton>
        }
      >
        <MajorEditor params={params} />
      </Suspense>
    </div>
  );
}

async function MajorEditor({ params }: Pick<Props, "params">) {
  const { majorId } = await params;
  const majors = await loadMajors();
  // 불러오지 못했다는 안내는 레이아웃이 보여준다.
  if (!majors) return null;
  const major = majors.find((item) => item.majorId === majorId);
  if (!major) {
    return (
      <p className={`${CARD} p-10 text-body-m text-body`}>
        없는 전공이에요. 목록에서 다시 골라 주세요.
      </p>
    );
  }
  return (
    <MajorForm
      majorId={major.majorId}
      name={major.name}
      saved={readTexts(major)}
    />
  );
}
