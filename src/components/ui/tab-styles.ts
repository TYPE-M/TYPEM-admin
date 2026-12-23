/** 탭 버튼과 탭 모양 링크를 담는 줄 */
export const TAB_LIST =
  "flex [scrollbar-width:none] gap-2 overflow-x-auto sm:gap-4";

/** 탭 버튼과 탭 모양 링크가 같이 쓰는 스타일이다. */
export function tabStyles(selected: boolean) {
  return `shrink-0 px-2 pt-4 text-label-l -outline-offset-2 sm:text-title-m ${
    selected
      ? "border-b-4 border-brand pb-3 text-brand"
      : "border-b border-default pb-[15px] text-caption hover:text-title"
  }`;
}
