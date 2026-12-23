"use client";

import { useTransition } from "react";
import { useRouter } from "next/navigation";
import { buttonStyles } from "./button";

export function LoadFailed({
  title,
  retry,
}: {
  title: string;
  /** 없으면 화면을 새로고침한다. */
  retry?: () => void;
}) {
  const router = useRouter();
  const [pending, startTransition] = useTransition();
  return (
    <div role="alert" className="flex flex-col items-center gap-6 pt-20">
      <p className="text-center text-heading-3 sm:text-heading-2">{title}</p>
      <button
        type="button"
        disabled={pending}
        onClick={() => startTransition(() => (retry ?? router.refresh)())}
        className={buttonStyles("primary", "l")}
      >
        다시 시도
      </button>
    </div>
  );
}
