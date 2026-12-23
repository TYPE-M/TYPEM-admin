import { Suspense } from "react";
import type { Metadata } from "next";
import { LoadFailed } from "@/components/ui/load-failed";
import { PageHeader } from "@/components/ui/page-header";
import { loadMajors } from "@/features/majors/load-majors";
import { loadQuestions } from "@/features/questions/load-questions";
import { QuestionManager } from "@/features/questions/question-manager";

export const metadata: Metadata = { title: "문항 관리" };

const HEADER = {
  title: "문항 관리",
  description: "검사에 쓰는 문항을 고치고 추가해요.",
};

export default function QuestionsPage() {
  return (
    <Suspense fallback={<PageHeader {...HEADER} />}>
      <Questions />
    </Suspense>
  );
}

async function Questions() {
  const [questions, majors] = await Promise.all([
    loadQuestions(),
    loadMajors(),
  ]);
  if (!questions || !majors) {
    return (
      <>
        <PageHeader {...HEADER} />
        <LoadFailed title="문항을 불러오지 못했어요" />
      </>
    );
  }
  return (
    <QuestionManager
      {...HEADER}
      questions={questions}
      // 긴 글은 이 화면에서 쓰지 않으므로 브라우저로 보내지 않는다.
      majors={majors.map(({ majorId, name, track }) => ({
        majorId,
        name,
        track,
      }))}
    />
  );
}
