import { useId } from "react";
import { formatCssColor, parseCssColor } from "@moyarich/css-color-parser";
import "./ColorInput.css";

export function ColorInput({
  label,
  value,
  onChange,
  picker = false,
  pickerFallback = "#000000",
}: {
  label: string;
  value: string;
  onChange: (value: string) => void;
  picker?: boolean;
  pickerFallback?: string;
}) {
  const id = useId();
  const parsed = picker ? parseCssColor(value) : null;
  const pickerValue = parsed
    ? formatCssColor(parsed.color, { format: "hex" }).slice(0, 7)
    : pickerFallback;
  return (
    <div className="color-input">
      <label htmlFor={id}>{label}</label>
      <div className={`color-input__controls${picker ? " color-input__controls--picker" : ""}`}>
        <input
          id={id}
          value={value}
          onChange={(event) => onChange(event.target.value)}
          spellCheck={false}
        />
        {picker && (
          <input
            type="color"
            aria-label={`Pick ${label.toLowerCase()} color`}
            value={pickerValue}
            onChange={(event) => onChange(event.target.value)}
          />
        )}
      </div>
    </div>
  );
}
