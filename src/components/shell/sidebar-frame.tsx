"use client";

import { useState, type ReactNode } from "react";
import Link from "next/link";
import { buttonStyles } from "@/components/ui/button";
import { ROUTES } from "@/lib/routes";

/** 넓은 화면에서는 항상 보이고, 좁은 화면에서는 메뉴 버튼으로 창 전체에 펼친다. */
export function SidebarFrame({ children }: { children: ReactNode }) {
  const [open, setOpen] = useState(false);
  return (
    <aside
      className={`${open ? "max-lg:absolute max-lg:inset-3" : ""} relative z-10 flex min-h-0 flex-col bg-surface lg:w-80 lg:shrink-0`}
    >
      <div className="flex items-center justify-between px-3 py-2 lg:hidden">
        <Link href={ROUTES.home} className="text-heading-3 text-brand">
          TYPE:M
        </Link>
        <button
          type="button"
          aria-expanded={open}
          aria-controls="sidebar"
          onClick={() => setOpen(!open)}
          className={buttonStyles("secondary", "m")}
        >
          {open ? "닫기" : "메뉴"}
        </button>
      </div>
      <div
        id="sidebar"
        onClick={(event) => {
          if ((event.target as Element).closest("a")) setOpen(false);
        }}
        className={`${open ? "flex" : "hidden"} isolate min-h-0 flex-1 scroll-area flex-col gap-1.5 px-3 py-4 lg:flex lg:px-[22px] lg:pt-13 lg:pb-7`}
      >
        {children}
      </div>
    </aside>
  );
}
