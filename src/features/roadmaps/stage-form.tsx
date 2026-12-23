import type { ReactNode } from "react";
import { buttonStyles } from "@/components/ui/button";
import { Icon } from "@/components/ui/icon";
import type { RoadmapStage } from "@/lib/api/types";

const ICON_BUTTON =
  "-m-2 shrink-0 rounded-sm p-2 hover:bg-subtle disabled:opacity-30 disabled:hover:bg-transparent";

export function StageForm({
  number,
  stage: { title, items },
  saving,
  onAdd,
  onEdit,
  onRemove,
  children,
}: {
  number: number;
  stage: RoadmapStage;
  saving: boolean;
  onAdd: () => void;
  onEdit: (index: number) => void;
  onRemove: (index: number) => void;
  /** 로드맵 전체를 저장하는 버튼 */
  children: ReactNode;
}) {
  // 서버가 항목이 없는 단계를 받지 않는다.
  const isLast = items.length === 1;
  return (
    <section
      aria-labelledby="stage-title"
      className="flex flex-1 flex-col gap-6 rounded-lg border border-default bg-surface p-5 shadow-card sm:p-10"
    >
      <h2 id="stage-title" className="text-heading-3 sm:text-heading-2">
        {number}단계 {title}
      </h2>
      <ul>
        {items.map((item, index) => (
          <li
            key={item.itemId ?? `new-${index}`}
            className="flex items-center gap-4 border-b border-default py-[0.96875rem]"
          >
            <span className="min-w-0 flex-1 text-body-m wrap-anywhere">
              {item.text}
            </span>
            <button
              type="button"
              aria-label={`수정: ${item.text}`}
              onClick={() => onEdit(index)}
              disabled={saving}
              className={ICON_BUTTON}
            >
              <Icon name="edit" />
            </button>
            <button
              type="button"
              aria-label={`삭제: ${item.text}`}
              onClick={() => onRemove(index)}
              disabled={saving || isLast}
              className={ICON_BUTTON}
            >
              <Icon name="trash" />
            </button>
          </li>
        ))}
      </ul>
      {isLast && (
        <p className="text-body-s text-body">
          단계마다 항목이 하나는 있어야 해서 지울 수 없어요.
        </p>
      )}
      <button
        type="button"
        onClick={onAdd}
        disabled={saving}
        className={`self-end ${buttonStyles("secondary", "m")}`}
      >
        항목 추가
        <Icon name="plus" />
      </button>
      <div className="flex flex-wrap items-center justify-end gap-3">
        {children}
      </div>
    </section>
  );
}
