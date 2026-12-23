import { useId, type ComponentProps } from "react";

export function TextField({
  label,
  onChange,
  ...props
}: Omit<ComponentProps<"input">, "id" | "className" | "onChange"> & {
  label: string;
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
        onChange={(event) => onChange(event.target.value)}
        className="h-14 w-full rounded-md border border-default bg-subtle px-4 text-body-s shadow-inset"
        {...props}
      />
    </div>
  );
}
