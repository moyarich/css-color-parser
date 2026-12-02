const source =
  ":root {\n  --primary: #ff0000;\n  --secondary: #0000ff;\n  --variable-mix: color-mix(in srgb, var(--primary) 50%, var(--secondary));\n  --default: color-mix(red, blue);\n  --single: color-mix(in srgb, red);\n  --list: color-mix(in srgb, red 20%, lime 30%, blue);\n  --equal: color-mix(in srgb, red, blue);\n  --weighted: color-mix(in srgb, red 25%, blue);\n  --alpha: color-mix(in srgb, transparent, red);\n  --oklch: color-mix(in oklch, red 40%, blue);\n  --hue-mode: color-mix(in hsl longer hue, red, blue);\n}";

export default source;
