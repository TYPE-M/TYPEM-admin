import type { Metadata } from "next";
import { PageHeader } from "@/components/ui/page-header";
import { Preparing } from "@/components/ui/preparing";

export const metadata: Metadata = { title: "전공 정보" };

export default function MajorsPage() {
  return (
    <div className="flex flex-col gap-8">
      <PageHeader
        title="전공 정보"
        description="전공 설명과 선배 조언을 고쳐요."
      />
      <Preparing />
    </div>
  );
}
