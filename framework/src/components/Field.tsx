import type { ChangeEvent } from "react";

interface FieldProps {
  id: string;
  label: string;
  type: "text" | "password";
  value: string;
  autoComplete: string;
  onChange: (event: ChangeEvent<HTMLInputElement>) => void;
}

export function Field({
  id,
  label,
  type,
  value,
  autoComplete,
  onChange,
}: FieldProps) {
  return (
    <>
      <label htmlFor={id}>{label}</label>
      <input
        id={id}
        type={type}
        placeholder={label}
        value={value}
        autoComplete={autoComplete}
        onChange={onChange}
        aria-describedby="message-box"
        required
      />
    </>
  );
}
