function channelToLinear(channel: number) {
  const value = channel / 255;
  return value <= 0.04045 ? value / 12.92 : ((value + 0.055) / 1.055) ** 2.4;
}

function luminance(red: number, green: number, blue: number) {
  return (
    0.2126 * channelToLinear(red) +
    0.7152 * channelToLinear(green) +
    0.0722 * channelToLinear(blue)
  );
}

export function contrastRatio(
  foreground: { red: number; green: number; blue: number },
  background: { red: number; green: number; blue: number },
) {
  const lighter = Math.max(
    luminance(foreground.red, foreground.green, foreground.blue),
    luminance(background.red, background.green, background.blue),
  );
  const darker = Math.min(
    luminance(foreground.red, foreground.green, foreground.blue),
    luminance(background.red, background.green, background.blue),
  );

  return (lighter + 0.05) / (darker + 0.05);
}
