"use client";

import { useState } from "react";
import { useRouter } from "next/navigation";
import { ConflictDialog } from "@/components/ui/conflict-dialog";
import { PageHeader } from "@/components/ui/page-header";
import { SaveButtons } from "@/components/ui/save-buttons";
import { Toast, useToast } from "@/components/ui/toast";
import { MajorSelect, type MajorOption } from "@/features/majors/major-select";
import type { RoadmapItem, RoadmapStage } from "@/lib/api/types";
import { ROUTES } from "@/lib/routes";
import { useDraft } from "@/lib/use-draft";
import { confirmLeave, useLeaveWarning } from "@/lib/use-leave-warning";
import { useSave } from "@/lib/use-save";
import { saveRoadmapAction } from "./actions";
import { ItemDialog } from "./item-dialog";
import { RemoveDialog } from "./remove-dialog";
import { findRemovedItems } from "./removed-items";
import { isSameRoadmap } from "./same-roadmap";
import { StageForm } from "./stage-form";
import { moveItem, putItem, removeItem, replaceItems } from "./stage-items";
import { StageList } from "./stage-list";

export function RoadmapEditor({
  description,
  majors,
  major,
  saved,
}: {
  description: string;
  majors: MajorOption[];
  major: MajorOption;
  saved: RoadmapStage[];
}) {
  const router = useRouter();
  // 서버가 로드맵을 통째로 받아서 모든 단계를 함께 들고 있다.
  const {
    base,
    value: stages,
    dirty,
    change,
    discard: discardDraft,
  } = useDraft(saved, isSameRoadmap);
  const [selected, setSelected] = useState(0);
  const [stageOpen, setStageOpen] = useState(false);
  const [editing, setEditing] = useState<number | "new" | null>(null);
  const [confirming, setConfirming] = useState(false);
  const { toast, showToast, hideToast } = useToast();

  const stage = stages[selected] ?? stages[0];
  const removed = findRemovedItems(base, stages);
  function discard() {
    discardDraft();
    // 열린 창이 방금 버린 항목을 가리키면, 거기서 고친 내용이 말없이 사라진다.
    setEditing(null);
  }
  const { save, saving, conflicted, closeConflict } = useSave({
    savedTitle: `${major.name} 로드맵을 저장했어요`,
    discard,
    showToast,
  });
  useLeaveWarning(dirty, discard);

  function changeItems(update: (items: RoadmapItem[]) => RoadmapItem[]) {
    if (stage) change(replaceItems(stages, stage, update(stage.items)));
  }

  function submitItem(next: RoadmapItem) {
    if (editing !== null) {
      changeItems((items) => putItem(items, editing, next));
    }
    setEditing(null);
  }

  function changeMajor(majorId: string) {
    if (dirty && !confirmLeave()) return;
    discard();
    router.push(ROUTES.roadmap(majorId));
  }

  function submit() {
    setConfirming(false);
    save(() => saveRoadmapAction(major.majorId, base, stages));
  }

  return (
    <div className="flex flex-col gap-8">
      <PageHeader
        title={`${major.name} 로드맵`}
        description={description}
        action={
          <div className="w-full sm:w-70">
            <MajorSelect
              label="전공"
              hideLabel
              majors={majors}
              value={major.majorId}
              onChange={changeMajor}
              disabled={saving}
            />
          </div>
        }
      />
      {stage ? (
        <div className="grid gap-6 lg:grid-cols-[682fr_698fr]">
          {/* 좁은 화면에서는 단계를 고르면 목록 대신 수정 화면만 보여준다. */}
          <div className={stageOpen ? "hidden lg:grid" : "grid"}>
            <StageList
              stages={stages}
              selected={stage}
              onSelect={(index) => {
                setSelected(index);
                setStageOpen(true);
              }}
            />
          </div>
          <div
            className={`flex-col gap-4 lg:flex ${stageOpen ? "flex" : "hidden"}`}
          >
            <button
              type="button"
              onClick={() => setStageOpen(false)}
              className="self-start text-label-l text-brand lg:hidden"
            >
              단계 목록으로
            </button>
            <StageForm
              number={stages.indexOf(stage) + 1}
              stage={stage}
              saving={saving}
              onAdd={() => setEditing("new")}
              onMove={(from, to) =>
                changeItems((items) => moveItem(items, from, to))
              }
              onEdit={setEditing}
              onRemove={(index) =>
                changeItems((items) => removeItem(items, index))
              }
            >
              {dirty && (
                <p className="mr-auto text-body-s text-body">
                  저장하지 않은 내용이 있어요.
                </p>
              )}
              <SaveButtons
                dirty={dirty}
                saving={saving}
                onDiscard={discard}
                onSave={() =>
                  removed.length > 0 ? setConfirming(true) : submit()
                }
              />
            </StageForm>
          </div>
        </div>
      ) : (
        <p className="text-body-m text-body">로드맵이 없어요.</p>
      )}
      {editing !== null && (
        <ItemDialog
          item={editing === "new" ? undefined : stage?.items[editing]}
          onSubmit={submitItem}
          onLeave={discard}
          onClose={() => setEditing(null)}
        />
      )}
      {confirming && (
        <RemoveDialog
          items={removed}
          onConfirm={submit}
          onClose={() => setConfirming(false)}
        />
      )}
      {conflicted && (
        <ConflictDialog
          onReload={() => {
            discard();
            closeConflict();
          }}
          onClose={closeConflict}
        />
      )}
      <Toast toast={toast} onClose={hideToast} />
    </div>
  );
}
