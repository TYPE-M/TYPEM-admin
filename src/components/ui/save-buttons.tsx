import { buttonStyles } from "./button";

/** 고친 내용을 버리거나 저장하는 버튼 두 개 */
export function SaveButtons({
  dirty,
  saving,
  complete = true,
  onDiscard,
  onSave,
}: {
  /** 저장하지 않은 내용이 있는지 */
  dirty: boolean;
  saving: boolean;
  /** 꼭 있어야 하는 내용을 다 채웠는지 */
  complete?: boolean;
  onDiscard: () => void;
  /** 없으면 버튼이 들어 있는 form을 제출한다. */
  onSave?: () => void;
}) {
  return (
    <>
      <button
        type="button"
        onClick={onDiscard}
        disabled={!dirty || saving}
        className={buttonStyles("secondary", "m")}
      >
        취소
      </button>
      <button
        type={onSave ? "button" : "submit"}
        onClick={onSave}
        disabled={!dirty || !complete || saving}
        className={buttonStyles("primary", "m")}
      >
        {saving ? "저장 중" : "저장"}
      </button>
    </>
  );
}
