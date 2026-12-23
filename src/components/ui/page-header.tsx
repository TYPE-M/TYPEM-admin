import type { ReactNode } from "react";

export function PageHeader({
  title,
  description,
  action,
}: {
  title: string;
  description: string;
  /** 오른쪽에 놓는 대표 버튼 */
  action?: ReactNode;
}) {
  return (
    <header className="flex flex-wrap items-center justify-between gap-4">
      <div className="flex flex-col gap-1.5">
        <h1 className="text-heading-3 sm:text-heading-2">{title}</h1>
        <p className="text-body-s text-body sm:text-body-l">{description}</p>
      </div>
      {action}
    </header>
  );
}
