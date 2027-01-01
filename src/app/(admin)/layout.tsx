import { Suspense, type ReactNode } from "react";
import { redirect } from "next/navigation";
import { Sidebar } from "@/components/shell/sidebar";
import { SkipButton } from "@/components/shell/skip-button";
import { Window } from "@/components/shell/window";
import { WindowContent } from "@/components/shell/window-content";
import { buttonStyles } from "@/components/ui/button";
import { LoadFailed } from "@/components/ui/load-failed";
import { logoutAction } from "@/features/auth/actions";
import { loadViewer } from "@/lib/auth/viewer";
import { ROUTES } from "@/lib/routes";

export default function AdminLayout({ children }: LayoutProps<"/">) {
  return (
    <Window>
      <Suspense fallback={<WindowContent>{null}</WindowContent>}>
        <AdminOnly>{children}</AdminOnly>
      </Suspense>
    </Window>
  );
}

/** 화면만 막는다. 레이아웃은 화면을 옮길 때 다시 확인하지 않으므로, 데이터는 TYPEM-server가 권한을 확인한다. */
async function AdminOnly({ children }: { children: ReactNode }) {
  const viewer = await loadViewer();
  if (viewer === "failed") {
    return (
      <WindowContent>
        <LoadFailed title="관리자인지 확인하지 못했어요" />
      </WindowContent>
    );
  }
  if (!viewer) redirect(ROUTES.login);
  if (viewer.role !== "ADMIN") {
    return (
      <WindowContent>
        <NotAdmin />
      </WindowContent>
    );
  }
  return (
    <>
      <SkipButton />
      <Sidebar />
      <WindowContent>{children}</WindowContent>
    </>
  );
}

function NotAdmin() {
  return (
    <div className="flex flex-col items-center gap-6 pt-20 text-center">
      <h1 className="text-heading-3 sm:text-heading-2">
        관리자만 쓸 수 있어요
      </h1>
      <p className="text-body-m text-body">
        관리자로 지정된 계정으로 다시 로그인해 주세요.
      </p>
      <form action={logoutAction}>
        <button type="submit" className={buttonStyles("primary", "l")}>
          로그아웃
        </button>
      </form>
    </div>
  );
}
