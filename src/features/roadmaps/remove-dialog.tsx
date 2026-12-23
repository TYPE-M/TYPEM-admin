import { buttonStyles } from "@/components/ui/button";
import { Dialog } from "@/components/ui/dialog";
import type { RoadmapItem } from "@/lib/api/types";

export function RemoveDialog({
  items,
  onConfirm,
  onClose,
}: {
  items: RoadmapItem[];
  onConfirm: () => void;
  onClose: () => void;
}) {
  return (
    <Dialog title={`항목 ${items.length}개를 지울까요?`} onClose={onClose}>
      <p className="text-body-m">
        학생들이 이 항목에 체크한 기록도 함께 지워지고, 되돌릴 수 없어요.
      </p>
      <ul className="max-h-60 scroll-area list-disc pl-5 text-body-s text-body">
        {items.map((item) => (
          <li key={item.itemId}>{item.text}</li>
        ))}
      </ul>
      <div className="flex justify-end gap-3">
        <button
          type="button"
          onClick={onClose}
          className={buttonStyles("secondary", "m")}
        >
          취소
        </button>
        <button
          type="button"
          onClick={onConfirm}
          className={buttonStyles("danger", "m")}
        >
          지우고 저장
        </button>
      </div>
    </Dialog>
  );
}
