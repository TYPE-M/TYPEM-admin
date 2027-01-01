import { useId } from "react";
import { LimitNotice } from "./limit-notice";

export function TextArea({
  label,
  hint,
  value,
  onChange,
  className,
  ...props
}: {
  label: string;
  hint?: string;
  value: string;
  onChange: (value: string) => void;
  /** 최소 높이. 글이 길어지면 늘어난다. */
  className: string;
  disabled?: boolean;
  required?: boolean;
  maxLength?: number;
}) {
  const id = useId();
  return (
    <div className="flex flex-col gap-2">
      <label htmlFor={id} className="text-label-s">
        {label}
      </label>
      <textarea
        id={id}
        aria-describedby={`${id}-hint ${id}-limit`}
        value={value}
        onChange={(event) => onChange(event.target.value)}
        className={`field-sizing-content w-full resize-none rounded-md border border-default bg-subtle p-4 text-input shadow-inset ${className}`}
        {...props}
      />
      {hint && (
        <p id={`${id}-hint`} className="text-caption-m text-caption">
          {hint}
        </p>
      )}
      <LimitNotice
        id={`${id}-limit`}
        value={value}
        maxLength={props.maxLength}
      />
    </div>
  );
}
