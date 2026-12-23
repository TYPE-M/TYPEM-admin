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
      className="flex flex-col gap-5 rounded-lg border border-default bg-surface p-5 shadow-card sm:p-8"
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
              className={`flex w-full items-center justify-between gap-4 rounded-md border px-4 py-3 text-left ${
                stage === selected
                  ? "border-brand bg-subtle text-label-l"
                  : "border-transparent text-body-m hover:bg-subtle"
              }`}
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
