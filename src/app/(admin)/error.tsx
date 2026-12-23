"use client";

import { LoadFailed } from "@/components/ui/load-failed";

/** 예상하지 못한 오류가 나도 사이드바는 그대로 두고 내용 자리에만 안내한다. */
export default function PageError({ retry }: { retry: () => void }) {
  return <LoadFailed title="화면을 보여주지 못했어요" retry={retry} />;
}
