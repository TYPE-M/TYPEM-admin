import { Suspense } from "react";
import Link from "next/link";
import { loadMajors } from "@/features/majors/load-majors";
import { MajorForm } from "@/features/majors/major-form";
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
      <Suspense>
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
      <p className="rounded-lg border border-default bg-surface p-10 text-body-m text-body shadow-card">
        없는 전공이에요. 목록에서 다시 골라 주세요.
      </p>
    );
  }
  return (
    <MajorForm
      majorId={major.majorId}
      name={major.name}
      saved={{
        detail: major.detail ?? "",
        seniorAdvice: major.seniorAdvice ?? "",
      }}
    />
  );
}
