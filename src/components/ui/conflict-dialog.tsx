import { buttonStyles } from "./button";
import { Dialog } from "./dialog";

/** 고치는 사이 다른 곳에서 먼저 저장했을 때 보여준다. */
export function ConflictDialog({
  onReload,
  onClose,
}: {
  /** 고친 내용을 버리고 새 내용을 보여준다. */
  onReload: () => void;
  onClose: () => void;
}) {
  return (
    <Dialog title="그 사이 내용이 바뀌었어요" onClose={onClose}>
      <p className="text-body-m">
        다른 곳에서 먼저 저장해서, 지금 고친 내용은 저장하지 않았어요. 새 내용을
        불러온 뒤 다시 고쳐 주세요.
      </p>
      <p className="text-body-s text-body">
        새 내용을 불러오면 지금 고친 내용은 사라져요. 필요하면 닫고 먼저 복사해
        두세요.
      </p>
      <div className="flex justify-end gap-3">
        <button
          type="button"
          onClick={onClose}
          className={buttonStyles("secondary", "m")}
        >
          닫기
        </button>
        <button
          type="button"
          onClick={onReload}
          className={buttonStyles("primary", "m")}
        >
          새 내용 불러오기
        </button>
      </div>
    </Dialog>
  );
}
