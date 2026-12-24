export function Toggle({
  label,
  checked,
  onChange,
  disabled,
}: {
  label: string;
  checked: boolean;
  onChange: (checked: boolean) => void;
  disabled?: boolean;
}) {
  return (
    <button
      type="button"
      role="switch"
      aria-label={label}
      aria-checked={checked}
      disabled={disabled}
      onClick={() => onChange(!checked)}
      className={`relative h-6.5 w-11 shrink-0 rounded-full align-middle shadow-toggle ${checked ? "bg-toggle-on" : "bg-toggle-off"}`}
    >
      {/* 가는 쪽 끝이 먼저 움직여서 손잡이가 늘어났다가 줄어든다. */}
      <span
        className={`absolute inset-y-1 rounded-full border border-white/95 bg-knob shadow-knob motion-reduce:[transition:none] ${
          checked
            ? "right-1 left-5.5 [transition:right_150ms_ease-out,left_300ms_ease-out]"
            : "right-5.5 left-1 [transition:left_150ms_ease-out,right_300ms_ease-out]"
        }`}
      />
    </button>
  );
}
