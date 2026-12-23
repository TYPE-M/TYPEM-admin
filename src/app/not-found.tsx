import type { Metadata } from "next";
import Link from "next/link";
import { Window } from "@/components/shell/window";
import { WindowContent } from "@/components/shell/window-content";
import { buttonStyles } from "@/components/ui/button";
import { ROUTES } from "@/lib/routes";

export const metadata: Metadata = { title: "없는 화면" };

export default function NotFound() {
  return (
    <Window>
      <WindowContent>
        <div className="flex flex-col items-center gap-6 pt-20 text-center">
          <h1 className="text-heading-3 sm:text-heading-2">
            화면을 찾을 수 없어요
          </h1>
          <p className="text-body-m text-body">
            주소가 잘못됐거나 없어진 화면이에요.
          </p>
          <Link href={ROUTES.home} className={buttonStyles("primary", "l")}>
            처음으로
          </Link>
        </div>
      </WindowContent>
    </Window>
  );
}
