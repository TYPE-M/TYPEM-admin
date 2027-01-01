"use client";

import { useRef, useState, type KeyboardEvent, type ReactNode } from "react";
import Link from "next/link";
import { buttonStyles } from "@/components/ui/button";
import { ROUTES } from "@/lib/routes";
import { useHistoryMove } from "@/lib/use-history-move";

/** 넓은 화면에서는 항상 보이고, 좁은 화면에서는 메뉴 버튼으로 창 전체에 펼친다. */
export function SidebarFrame({ children }: { children: ReactNode }) {
  const [open, setOpen] = useState(false);
  const buttonRef = useRef<HTMLButtonElement>(null);
  // 메뉴의 링크를 누르지 않고 뒤로 가도 이동한 화면이 보이게 한다.
  useHistoryMove(() => setOpen(false));

  function closeOnEscape(event: KeyboardEvent) {
    if (!open || event.key !== "Escape") return;
    setOpen(false);
    buttonRef.current?.focus();
  }

  return (
    <aside
      onKeyDown={closeOnEscape}
      className={`${open ? "max-lg:absolute max-lg:inset-3" : ""} relative z-10 flex min-h-0 flex-col bg-surface lg:w-80 lg:shrink-0`}
    >
      <div className="flex items-center justify-between px-3 py-2 lg:hidden">
        <Link href={ROUTES.home} className="text-heading-3 text-brand">
          TYPE:M
        </Link>
        <button
          ref={buttonRef}
          type="button"
          aria-expanded={open}
          aria-controls="sidebar"
          onClick={() => setOpen(!open)}
          className={buttonStyles("secondary", "m")}
        >
          {open ? "닫기" : "메뉴"}
        </button>
      </div>
      {/* 스크롤되는 면은 넘친 부분을 자른다. 밀려나온 메뉴와 불룩해진 면이 잘리지 않도록 오른쪽으로 20px 넓힌다.
          스크롤 막대가 그 위를 덮지 않게 넓은 화면에서는 숨긴다. */}
      <div
        id="sidebar"
        onClick={(event) => {
          if ((event.target as Element).closest("a")) setOpen(false);
        }}
        className={`${open ? "flex" : "hidden"} isolate min-h-0 flex-1 scroll-area flex-col gap-1.5 px-3 py-4 lg:-mr-5 lg:flex lg:[scrollbar-width:none] lg:pt-13 lg:pr-10.5 lg:pb-7 lg:pl-5.5`}
      >
        {children}
      </div>
    </aside>
  );
}
