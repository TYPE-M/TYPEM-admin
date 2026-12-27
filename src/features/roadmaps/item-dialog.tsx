"use client";

import { useState } from "react";
import { buttonStyles } from "@/components/ui/button";
import { Dialog } from "@/components/ui/dialog";
import { TextField } from "@/components/ui/text-field";
import type { RoadmapItem } from "@/lib/api/types";
import { useLeaveWarning } from "@/lib/use-leave-warning";

const MAX_LENGTH = 255;
const MAX_URL_LENGTH = 1000;

/** item이 없으면 새 항목을 추가한다. 여기서 바꾼 내용은 로드맵을 저장해야 서버에 남는다. */
export function ItemDialog({
  item,
  onSubmit,
  onLeave,
  onClose,
}: {
  item?: RoadmapItem;
  onSubmit: (item: RoadmapItem) => void;
  /** 쓰던 내용을 저장하지 않고 다른 화면으로 갈 때 */
  onLeave: () => void;
  onClose: () => void;
}) {
  const [text, setText] = useState(item?.text ?? "");
  const [title, setTitle] = useState(item?.resource?.title ?? "");
  const [url, setUrl] = useState(item?.resource?.url ?? "");
  const hasResource = Boolean(title.trim() || url.trim());
  const complete =
    text.trim() && (!hasResource || (title.trim() && url.trim()));
  const dirty =
    text !== (item?.text ?? "") ||
    title !== (item?.resource?.title ?? "") ||
    url !== (item?.resource?.url ?? "");
  useLeaveWarning(dirty, onLeave);

  return (
    <Dialog title={item ? "항목 수정" : "항목 추가"} onClose={onClose}>
      <form
        onSubmit={(event) => {
          event.preventDefault();
          onSubmit({
            itemId: item?.itemId ?? null,
            text: text.trim(),
            resource: hasResource
              ? { title: title.trim(), url: url.trim() }
              : null,
          });
        }}
        className="flex flex-col gap-8"
      >
        <TextField
          label="항목 내용"
          value={text}
          onChange={setText}
          required
          maxLength={MAX_LENGTH}
        />
        <TextField
          label="추천 자료 이름"
          value={title}
          onChange={setTitle}
          placeholder="없으면 비워 두세요"
          required={hasResource}
          maxLength={MAX_LENGTH}
        />
        <TextField
          label="추천 자료 주소"
          value={url}
          onChange={setUrl}
          placeholder="https://"
          inputMode="url"
          pattern="\s*[Hh][Tt][Tt][Pp][Ss]?:\/\/[^\s\/]\S*\s*"
          title="http:// 또는 https://로 시작하는 주소"
          required={hasResource}
          maxLength={MAX_URL_LENGTH}
        />
        <div className="flex justify-end gap-3">
          <button
            type="button"
            onClick={onClose}
            className={buttonStyles("secondary", "m")}
          >
            취소
          </button>
          <button
            type="submit"
            disabled={!complete}
            className={buttonStyles("primary", "m")}
          >
            {item ? "수정" : "추가"}
          </button>
        </div>
      </form>
    </Dialog>
  );
}
