import {
  useId,
  useState,
  type ComponentPropsWithoutRef,
  type CSSProperties,
  type ReactNode,
} from "react";
import { CodeExample, type CodeExampleFile } from "../CodeExample/CodeExample";
import "./ExampleSource.css";

export interface ExampleSourceToggleProps {
  type: "button";
  "aria-expanded": boolean;
  "aria-controls": string;
  onClick: () => void;
}

export interface ExampleSourceProps extends Omit<
  ComponentPropsWithoutRef<"div">,
  "children"
> {
  source?: string;
  files?: readonly CodeExampleFile[];
  ariaLabel: string;

  /** Controls the expanded state from outside. */
  expanded?: boolean;
  /** Initial state when uncontrolled. */
  defaultExpanded?: boolean;
  onExpandedChange?: (expanded: boolean) => void;
  /** When false, the code is always fully shown, with no toggle or fade. */
  collapsible?: boolean;

  showLabel?: ReactNode;
  hideLabel?: ReactNode;
  showFade?: boolean;
  /** Exposed to CSS as --mr-example-source-height. A number means pixels. */
  collapsedHeight?: number | string;

  fadeClassName?: string;
  buttonClassName?: string;
  /** Replaces the default button. Spread toggleProps onto your control. */
  renderToggle?: (
    toggleProps: ExampleSourceToggleProps,
    expanded: boolean,
  ) => ReactNode;
}

export function ExampleSource({
  source,
  files,
  ariaLabel,
  expanded: expandedProp,
  defaultExpanded = false,
  onExpandedChange,
  collapsible = true,
  showLabel = "View Code",
  hideLabel = "Hide Code",
  showFade = true,
  collapsedHeight,
  className,
  fadeClassName,
  buttonClassName,
  renderToggle,
  style,
  ...divProps
}: ExampleSourceProps) {
  const [internalExpanded, setInternalExpanded] = useState(defaultExpanded);
  const contentId = useId();
  const expanded = !collapsible || (expandedProp ?? internalExpanded);

  const toggle = () => {
    const next = !expanded;
    if (expandedProp === undefined) setInternalExpanded(next);
    onExpandedChange?.(next);
  };

  const toggleProps: ExampleSourceToggleProps = {
    type: "button",
    "aria-expanded": expanded,
    "aria-controls": contentId,
    onClick: toggle,
  };

  const rootStyle = {
    ...(collapsedHeight !== undefined && {
      "--mr-example-source-height":
        typeof collapsedHeight === "number"
          ? `${collapsedHeight}px`
          : collapsedHeight,
    }),
    ...style,
  } as CSSProperties;

  return (
    <div
      {...divProps}
      className={cx("example-source", expanded && "is-expanded", className)}
      style={rootStyle}
    >
      <div id={contentId}>
        <CodeExample value={source} files={files} ariaLabel={ariaLabel} />
      </div>

      {showFade && !expanded && (
        <div className={cx("source-fade", fadeClassName)} aria-hidden="true" />
      )}

      {collapsible &&
        (renderToggle ? (
          renderToggle(toggleProps, expanded)
        ) : (
          <button
            {...toggleProps}
            className={cx("view-code-button", buttonClassName)}
          >
            {expanded ? hideLabel : showLabel}
          </button>
        ))}
    </div>
  );
}

function cx(...classes: Array<string | false | undefined>) {
  return classes.filter(Boolean).join(" ");
}
