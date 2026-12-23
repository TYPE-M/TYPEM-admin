import type { ReactNode } from "react";
import { Icon } from "@/components/ui/icon";
import { logoutAction } from "@/features/auth/actions";
import { ROUTES } from "@/lib/routes";
import { MenuLink } from "./menu-link";
import { SidebarFrame } from "./sidebar-frame";

export function Sidebar() {
  return (
    <SidebarFrame>
      <nav aria-label="주 메뉴" className="flex flex-col gap-1.5">
        <SectionTitle>검사 관리</SectionTitle>
        <MenuLink href={ROUTES.questions} icon="test" label="문항 관리" />
        <hr className="my-3.5 border-default" />
        <SectionTitle>전공 관리</SectionTitle>
        <MenuLink href={ROUTES.majors} icon="book" label="전공 정보" />
        <MenuLink href={ROUTES.roadmaps} icon="map" label="로드맵" />
      </nav>
      <div className="mt-auto flex items-center gap-3.5 px-0.5 pt-6">
        <span className="flex size-13 items-center justify-center rounded-full border border-default bg-surface text-brand shadow-raised">
          <Icon name="user" />
        </span>
        <div className="flex-1">
          <p className="text-label-l">관리자</p>
          <p className="text-caption-m text-body">TYPE:M</p>
        </div>
        <form action={logoutAction}>
          <button
            type="submit"
            className="rounded-sm px-2 py-1.5 text-caption-m text-body hover:bg-subtle"
          >
            로그아웃
          </button>
        </form>
      </div>
    </SidebarFrame>
  );
}

function SectionTitle({ children }: { children: ReactNode }) {
  return <h2 className="p-1 text-caption-m text-body">{children}</h2>;
}
