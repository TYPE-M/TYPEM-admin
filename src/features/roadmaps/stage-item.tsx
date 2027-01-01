import { Icon } from "@/components/ui/icon";
import type { RoadmapItem } from "@/lib/api/types";

const ICON_BUTTON =
  "-m-2 shrink-0 rounded-sm p-2 hover:bg-subtle disabled:opacity-30 disabled:hover:bg-transparent";

/** 로드맵 단계의 항목 한 줄 */
export function StageItem({
  item: { text, resource },
  saving,
  removable,
  position,
  count,
  onMove,
  onEdit,
  onRemove,
}: {
  item: RoadmapItem;
  saving: boolean;
  removable: boolean;
  /** 0부터 세는 지금 자리 */
  position: number;
  /** 이 단계의 항목 수 */
  count: number;
  onMove: (to: number) => void;
  onEdit: () => void;
  onRemove: () => void;
}) {
  return (
    <li className="flex flex-wrap items-center justify-end gap-4 border-b border-default py-[0.96875rem]">
      <div className="w-full min-w-0 wrap-anywhere sm:w-auto sm:flex-1">
        <p className="text-body-m">{text}</p>
        {resource && (
          <a
            href={resource.url}
            target="_blank"
            rel="noreferrer"
            title={resource.url}
            aria-label={`추천 자료: ${resource.title} (새 창)`}
            className="text-caption-m text-brand hover:underline"
          >
            추천 자료 · {resource.title}
          </a>
        )}
      </div>
      <button
        type="button"
        aria-label={`위로: ${text}`}
        onClick={() => onMove(position - 1)}
        disabled={saving || position === 0}
        className={ICON_BUTTON}
      >
        <Icon name="arrow-up" />
      </button>
      <button
        type="button"
        aria-label={`아래로: ${text}`}
        onClick={() => onMove(position + 1)}
        disabled={saving || position === count - 1}
        className={ICON_BUTTON}
      >
        <Icon name="arrow-down" />
      </button>
      <button
        type="button"
        aria-label={`수정: ${text}`}
        onClick={onEdit}
        disabled={saving}
        className={ICON_BUTTON}
      >
        <Icon name="edit" />
      </button>
      <button
        type="button"
        aria-label={`삭제: ${text}`}
        onClick={onRemove}
        disabled={saving || !removable}
        className={ICON_BUTTON}
      >
        <Icon name="trash" />
      </button>
    </li>
  );
}
