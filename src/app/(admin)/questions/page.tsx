import type { Metadata } from "next";
import { PageHeader } from "@/components/ui/page-header";
import { Preparing } from "@/components/ui/preparing";

export const metadata: Metadata = { title: "문항 관리" };

export default function QuestionsPage() {
  return (
    <div className="flex flex-col gap-8">
      <PageHeader
        title="문항 관리"
        description="검사에 쓰는 문항을 고치고, AI가 만든 문항을 등록해요."
      />
      <Preparing />
    </div>
  );
}
