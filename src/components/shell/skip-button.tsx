"use client";

/** 본문 면의 id */
export const CONTENT_ID = "content";

/** Tab을 처음 눌렀을 때만 보인다. 메뉴의 링크를 모두 지나지 않고 본문으로 간다. */
export function SkipButton() {
  return (
    <button
      type="button"
      onClick={() => document.getElementById(CONTENT_ID)?.focus()}
      className="sr-only focus:not-sr-only focus:absolute focus:top-3 focus:left-3 focus:z-20 focus:rounded-md focus:bg-surface focus:px-5 focus:py-3 focus:text-label-l focus:text-brand focus:shadow-raised"
    >
      본문으로 바로 가기
    </button>
  );
}
