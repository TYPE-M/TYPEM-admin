"use client";

import { useLayoutEffect, useState, type ReactNode } from "react";
import { usePathname } from "next/navigation";
import { CONTENT_ID } from "./skip-button";

// TypeScript에 아직 없는 브라우저 API다.
declare global {
  interface Window {
    navigation?: { currentEntry: { key: string; index: number } | null };
  }
}

/** 방문 기록마다 마지막으로 보던 위치 */
const positions = new Map<string, number>();

/** 창 안쪽의 내용 면. 사이드바는 그대로 있고 여기만 스크롤된다. */
export function WindowContent({ children }: { children: ReactNode }) {
  const [area, setArea] = useState<HTMLElement | null>(null);
  return (
    <main
      ref={setArea}
      id={CONTENT_ID}
      tabIndex={-1}
      className="min-h-0 min-w-0 flex-1 scroll-area rounded-lg border border-default bg-well p-5 shadow-well outline-none sm:p-8 xl:p-14"
    >
      {children}
      {area && <ScrollKeeper area={area} />}
    </main>
  );
}

/**
 * 브라우저는 창 전체의 스크롤 위치만 관리해서 직접 맞춘다.
 * 새 화면은 맨 위부터, 뒤로 가면 보던 위치부터 보여준다.
 */
function ScrollKeeper({ area }: { area: HTMLElement }) {
  const pathname = usePathname();

  useLayoutEffect(() => {
    // 방문 기록의 키를 모르는 오래된 브라우저에서는 항상 맨 위부터 보여준다.
    const visitKey = () => {
      const key = window.navigation?.currentEntry?.key;
      return key && `${key} ${pathname}`;
    };
    const savePosition = () => {
      const key = visitKey();
      if (key) positions.set(key, area.scrollTop);
    };
    area.scrollTo(0, positions.get(visitKey() ?? "") ?? 0);
    area.addEventListener("scroll", savePosition);
    return () => area.removeEventListener("scroll", savePosition);
  }, [area, pathname]);

  return null;
}
