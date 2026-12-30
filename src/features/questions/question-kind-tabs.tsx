import { TAB_LIST, tabStyles } from "@/components/ui/tab-styles";
import { QUESTION_KINDS, type QuestionKind } from "./question-kinds";

export function QuestionKindTabs({
  selected,
  onSelect,
}: {
  selected: QuestionKind;
  onSelect: (kind: QuestionKind) => void;
}) {
  return (
    <div role="group" aria-label="문항 종류" className={TAB_LIST}>
      {QUESTION_KINDS.map((kind) => (
        <button
          key={kind.title}
          type="button"
          aria-pressed={kind === selected}
          onClick={() => onSelect(kind)}
          className={tabStyles(kind === selected)}
        >
          {kind.title}
        </button>
      ))}
    </div>
  );
}
