import { useId, type ComponentProps } from "react";
import { LimitNotice } from "./limit-notice";

export function TextField({
  label,
  value,
  onChange,
  ...props
}: Omit<ComponentProps<"input">, "id" | "className" | "value" | "onChange"> & {
  label: string;
  value: string;
  onChange: (value: string) => void;
}) {
  const id = useId();
  return (
    <div className="flex flex-col gap-2">
      <label htmlFor={id} className="text-label-s">
        {label}
      </label>
      <input
        id={id}
        aria-describedby={`${id}-limit`}
        value={value}
        onChange={(event) => onChange(event.target.value)}
        className="h-14 w-full rounded-md border border-default bg-subtle px-4 text-input shadow-inset"
        {...props}
      />
      <LimitNotice
        id={`${id}-limit`}
        value={value}
        maxLength={props.maxLength}
      />
    </div>
  );
}
