import type { Metadata } from "next";
import { PageHeader } from "@/components/ui/page-header";
import { Preparing } from "@/components/ui/preparing";

export const metadata: Metadata = { title: "로드맵" };

export default function RoadmapsPage() {
  return (
    <div className="flex flex-col gap-8">
      <PageHeader
        title="로드맵"
        description="단계를 고르고 항목을 추가하거나 고쳐요."
      />
      <Preparing />
    </div>
  );
}
