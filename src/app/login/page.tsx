import type { Metadata } from "next";
import { Suspense } from "react";
import { Window } from "@/components/shell/window";
import { WindowContent } from "@/components/shell/window-content";
import { buttonStyles } from "@/components/ui/button";
import { LOGIN_PARAM, ROUTES } from "@/lib/routes";

export const metadata: Metadata = { title: "로그인" };

type Props = PageProps<"/login">;

export default function LoginPage({ searchParams }: Props) {
  return (
    <Window>
      <WindowContent>
        <div className="flex flex-col items-center gap-8 pt-20 text-center">
          <div className="flex flex-col gap-2">
            <h1 className="text-heading-3 sm:text-heading-2">TYPE:M 관리자</h1>
            <p className="text-body-s text-body sm:text-body-l">
              관리자로 지정된 학교 계정으로 로그인해 주세요.
            </p>
          </div>
          <Suspense>
            <FailureMessage searchParams={searchParams} />
          </Suspense>
          {/* Link를 쓰면 미리 불러오면서 로그인이 시작되므로 a를 쓴다. */}
          <a href={ROUTES.startLogin} className={buttonStyles("datagsm", "l")}>
            DataGSM으로 로그인
          </a>
        </div>
      </WindowContent>
    </Window>
  );
}

async function FailureMessage({ searchParams }: Pick<Props, "searchParams">) {
  const failure = (await searchParams)[LOGIN_PARAM];
  if (!failure) return null;
  return (
    <p role="alert" className="text-body-m text-danger">
      {failure === "cancelled"
        ? "로그인을 취소했어요."
        : "로그인하지 못했어요. 잠시 후 다시 시도해 주세요."}
    </p>
  );
}
