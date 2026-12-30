import { CARD } from "@/components/ui/card";
import { listItemStyles } from "@/components/ui/list-item-styles";
import type { RoadmapStage } from "@/lib/api/types";

export function StageList({
  stages,
  selected,
  onSelect,
}: {
  stages: RoadmapStage[];
  selected: RoadmapStage;
  onSelect: (index: number) => void;
}) {
  return (
    <section
      aria-labelledby="stages-title"
      className={`${CARD} flex flex-col gap-5 p-5 sm:p-8`}
    >
      <h2 id="stages-title" className="text-title-m">
        단계
      </h2>
      <ol className="flex flex-col gap-1">
        {stages.map((stage, index) => (
          <li key={index}>
            <button
              type="button"
              aria-pressed={stage === selected}
              onClick={() => onSelect(index)}
              className={`w-full text-left ${listItemStyles(stage === selected)}`}
            >
              {index + 1}단계 {stage.title}
              <span className="shrink-0 text-caption-m text-body">
                {stage.items.length}개
              </span>
            </button>
          </li>
        ))}
      </ol>
    </section>
  );
}
