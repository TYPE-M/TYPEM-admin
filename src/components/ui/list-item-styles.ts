/** 왼쪽 목록에서 고칠 것을 고르는 한 줄. 버튼과 링크가 같이 쓴다. */
export function listItemStyles(selected: boolean) {
  return `flex items-center justify-between gap-4 rounded-md border px-4 py-3 ${
    selected
      ? "border-brand bg-subtle text-label-l"
      : "border-transparent text-body-m hover:bg-subtle"
  }`;
}
