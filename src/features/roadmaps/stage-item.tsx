import { Icon } from "@/components/ui/icon";
import type { RoadmapItem } from "@/lib/api/types";

const ICON_BUTTON =
  "-m-2 shrink-0 rounded-sm p-2 hover:bg-subtle disabled:opacity-30 disabled:hover:bg-transparent";

/** 로드맵 단계의 항목 한 줄 */
export function StageItem({
  item: { text },
  saving,
  removable,
  onEdit,
  onRemove,
}: {
  item: RoadmapItem;
  saving: boolean;
  removable: boolean;
  onEdit: () => void;
  onRemove: () => void;
}) {
  return (
    <li className="flex items-center gap-4 border-b border-default py-[0.96875rem]">
      <span className="min-w-0 flex-1 text-body-m wrap-anywhere">{text}</span>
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
