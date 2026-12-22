import { BlendModePreview } from "../../../../apps/playground/src/components/BlendModePreview";

export default function BlendModeExample() {
  return (
    <BlendModePreview
      initialForeground="#dc7182"
      initialBackground="#42bfd0"
      initialCanvas="#f7eef8"
      initialMode="multiply"
      initialTopLayer="foreground"
    />
  );
}
