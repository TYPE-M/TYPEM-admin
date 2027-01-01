import type { ReactNode } from "react";
import { buttonStyles } from "@/components/ui/button";
import { CARD } from "@/components/ui/card";
import { Icon } from "@/components/ui/icon";
import type { RoadmapStage } from "@/lib/api/types";
import { StageItem } from "./stage-item";

export function StageForm({
  number,
  stage: { title, items },
  saving,
  onAdd,
  onMove,
  onEdit,
  onRemove,
  children,
}: {
  number: number;
  stage: RoadmapStage;
  saving: boolean;
  onAdd: () => void;
  onMove: (from: number, to: number) => void;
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
      className={`${CARD} flex flex-1 flex-col gap-6 p-5 sm:p-10`}
    >
      <h2 id="stage-title" className="text-heading-3 sm:text-heading-2">
        {number}단계 {title}
      </h2>
      <ul>
        {items.map((item, index) => (
          <StageItem
            key={item.itemId ?? `new-${index}`}
            item={item}
            saving={saving}
            removable={!isLast}
            position={index}
            count={items.length}
            onMove={(to) => onMove(index, to)}
            onEdit={() => onEdit(index)}
            onRemove={() => onRemove(index)}
          />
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
