import { PreviewBlendMode } from "../../../../apps/playground/src/components/PreviewBlendMode";

export default function BlendModeExample() {
  return (
    <PreviewBlendMode
      initialForeground="#dc7182"
      initialBackground="#42bfd0"
      initialCanvas="#f7eef8"
      initialMode="multiply"
      initialTopLayer="foreground"
    />
  );
}
