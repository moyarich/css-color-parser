import { useId } from "react";
import "./SourceInput.css";

export function SourceInput({
  label,
  value,
  onChange,
  compact = false,
}: {
  label: string;
  value: string;
  onChange: (value: string) => void;
  compact?: boolean;
}) {
  const id = useId();
  return (
    <div className="source-input">
      <label htmlFor={id}>{label}</label>
      <textarea
        id={id}
        className={`source-input__textarea${compact ? " source-input__textarea--compact" : ""}`}
        value={value}
        onChange={(event) => onChange(event.target.value)}
        spellCheck={false}
      />
    </div>
  );
}
