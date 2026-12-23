"use client";

import { Window } from "@/components/shell/window";
import { WindowContent } from "@/components/shell/window-content";
import { LoadFailed } from "@/components/ui/load-failed";

/** 사이드바가 없는 화면이나 사이드바에서 오류가 났을 때 보여준다. */
export default function RootError({ retry }: { retry: () => void }) {
  return (
    <Window>
      <WindowContent>
        <LoadFailed title="화면을 보여주지 못했어요" retry={retry} />
      </WindowContent>
    </Window>
  );
}
