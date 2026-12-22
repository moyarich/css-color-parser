import { OutputPanel } from "../OutputPanel";
import { ColorInput } from "../ColorInput";
import { useMemo, useState, type CSSProperties } from "react";
import {
  blendModes,
  createBlendCss,
  parseBlendColors,
  type BlendLayer,
  type BlendMode,
} from "./blendMode";
import "./BlendModePreview.css";

export interface BlendModePreviewProps {
  initialForeground: string;
  initialBackground: string;
  initialCanvas: string;
  initialMode?: BlendMode;
  initialTopLayer?: BlendLayer;
}

export function BlendModePreview({
  initialForeground,
  initialBackground,
  initialCanvas,
  initialMode = "multiply",
  initialTopLayer = "foreground",
}: BlendModePreviewProps) {
  const [foreground, setForeground] = useState(initialForeground);
  const [background, setBackground] = useState(initialBackground);
  const [canvas, setCanvas] = useState(initialCanvas);
  const [mode, setMode] = useState<BlendMode>(initialMode);
  const [topLayer, setTopLayer] = useState<BlendLayer>(initialTopLayer);

  const parsed = useMemo(
    () => parseBlendColors(foreground, background, canvas),
    [foreground, background, canvas],
  );

  const generatedCss = parsed ? createBlendCss(parsed, mode, topLayer) : "";
  const previewStyle = parsed
    ? ({
        "--_mr-blend-preview-foreground": parsed.foreground,
        "--_mr-blend-preview-background": parsed.background,
        "--_mr-blend-preview-canvas": parsed.canvas,
        "--_mr-blend-preview-mode": mode,
      } as CSSProperties)
    : undefined;

  return (
    <div className="blend-mode-example">
      <div className="blend-workbench">
        <aside className="blend-sidebar">
          <div className="blend-sidebar__section">
            <span className="blend-sidebar__title">Colors</span>

            <ColorInput label="Foreground" value={foreground} onChange={setForeground} picker />
            <ColorInput label="Background" value={background} onChange={setBackground} picker pickerFallback="#ffffff" />
            <ColorInput label="Canvas" value={canvas} onChange={setCanvas} picker pickerFallback="#ffffff" />
          </div>

          <div className="blend-sidebar__section">
            <span className="blend-sidebar__title">Blend mode</span>
            <div
              className="blend-mode-grid"
              role="group"
              aria-label="Blend mode"
            >
              {blendModes.map((blendMode) => (
                <button
                  key={blendMode}
                  type="button"
                  aria-pressed={mode === blendMode}
                  onClick={() => setMode(blendMode)}
                >
                  {blendMode}
                </button>
              ))}
            </div>
          </div>

          <div className="blend-sidebar__section">
            <span className="blend-sidebar__title">Top layer</span>
            <div
              className="blend-layer-switch"
              role="group"
              aria-label="Top layer"
            >
              {(["foreground", "background"] as const).map((layer) => (
                <button
                  key={layer}
                  type="button"
                  aria-pressed={topLayer === layer}
                  onClick={() => setTopLayer(layer)}
                >
                  {layer === "foreground" ? "Foreground" : "Background"}
                </button>
              ))}
            </div>
          </div>
        </aside>

        <div className="blend-main">
          {parsed ? (
            <div
              className="blend-venn-preview"
              data-top-layer={topLayer}
              style={previewStyle}
            >
              <div className="blend-circle blend-circle--foreground" />
              <div className="blend-circle blend-circle--background" />
            </div>
          ) : (
            <div className="blend-invalid">
              Foreground, background, and canvas must resolve to supported CSS
              colors.
            </div>
          )}
        </div>
      </div>

      {parsed && (
        <>
          <div className="blend-values">
            <div>
              <span>Foreground</span>
              <code>{parsed.foreground}</code>
              <small>{parsed.foregroundFormat}</small>
            </div>
            <div>
              <span>Background</span>
              <code>{parsed.background}</code>
              <small>{parsed.backgroundFormat}</small>
            </div>
            <div>
              <span>Canvas</span>
              <code>{parsed.canvas}</code>
              <small>{parsed.canvasFormat}</small>
            </div>
            <div>
              <span>Blend mode</span>
              <code>{mode}</code>
              <small>CSS variable</small>
            </div>
            <div>
              <span>Top layer</span>
              <code>{topLayer}</code>
              <small>Controls stacking</small>
            </div>
          </div>

          <OutputPanel label="Generated CSS">{generatedCss}</OutputPanel>
        </>
      )}
    </div>
  );
}
