"use client";

import { useTransition } from "react";
import { useRouter } from "next/navigation";
import { buttonStyles } from "./button";

export function LoadFailed({ title }: { title: string }) {
  const router = useRouter();
  const [pending, startTransition] = useTransition();
  return (
    <div role="alert" className="flex flex-col items-center gap-6 pt-20">
      <h1 className="text-center text-heading-3 sm:text-heading-2">{title}</h1>
      <button
        type="button"
        disabled={pending}
        onClick={() => startTransition(() => router.refresh())}
        className={buttonStyles("primary", "l")}
      >
        다시 시도
      </button>
    </div>
  );
}
