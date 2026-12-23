const VARIANTS = {
  /** 한 화면의 대표 동작 하나에만 쓴다. */
  primary:
    "bg-action-default bg-gloss text-on-brand shadow-accent hover:bg-action-hover active:bg-action-pressed",
  secondary:
    "bg-surface text-title shadow-raised inset-ring inset-ring-[#d7e1ec] hover:bg-subtle",
  /** 되돌릴 수 없는 동작에만 쓴다. */
  danger:
    "bg-[#e86c6c] bg-linear-to-b from-white/26 to-transparent text-on-brand shadow-danger hover:bg-[#d65454]",
  datagsm: "bg-black text-on-brand shadow-accent hover:bg-[#1f1f1f]",
};

const SIZES = {
  l: "rounded-md px-7 py-4 text-label-l",
  m: "rounded-md px-5 py-3 text-label-l",
  /** 표의 줄 안에 넣는 버튼 */
  s: "rounded-sm px-3.5 py-2 text-label-s",
};

/** 버튼과 버튼 모양 링크가 같이 쓰는 스타일이다. */
export function buttonStyles(
  variant: keyof typeof VARIANTS,
  size: keyof typeof SIZES,
) {
  return `inline-flex shrink-0 items-center justify-center gap-4 whitespace-nowrap transition-colors disabled:cursor-default disabled:opacity-50 ${VARIANTS[variant]} ${SIZES[size]}`;
}
