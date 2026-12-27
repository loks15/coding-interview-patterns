// The banner at the top of the README; social-preview.png is rendered from it.
// The counts come from data/patterns.json.
import { C, box, pill, text } from "../scripts/lib/svg.mjs";
import { counts } from "../scripts/lib/data.mjs";

export default function draw(data) {
  const { patterns, problems } = counts(data);
  const w = 1280;
  const h = 640;
  let b = "";
  [1, 3, 5, 7, 9, 11, 13].forEach((v, i) => {
    const mid = i === 3;
    b += box(150 + i * 140, 400, 120, 120, { fill: mid ? C.amberFill : C.blueFill, stroke: mid ? C.amber : C.blue, rx: 14, width: 3 });
    b += text(210 + i * 140, 478, v, { size: 48, anchor: "middle", weight: 700, mono: true, color: mid ? "#92400e" : "#1e40af" });
  });
  b += pill(210, 570, "lo", C.blue, { size: 22 });
  b += pill(630, 570, "mid", C.amber, { size: 22 });
  b += pill(1050, 570, "hi", C.blue, { size: 22 });
  return `<svg xmlns="http://www.w3.org/2000/svg" width="${w}" height="${h}" viewBox="0 0 ${w} ${h}" role="img" aria-label="Coding interview patterns, with diagrams and practice problems">
<title>Coding interview patterns</title>
<rect width="${w}" height="${h}" fill="${C.bg}"/>
<rect x="0" y="0" width="${w}" height="12" fill="${C.blue}"/>
${text(640, 170, "Coding Interview Patterns", { size: 76, anchor: "middle", weight: 800 })}
${text(640, 240, `${patterns} patterns · ${problems} practice problems · JavaScript and Python`, { size: 32, anchor: "middle", color: C.muted })}
${text(640, 300, "readmedaily.com/patterns", { size: 30, anchor: "middle", weight: 600, color: C.blue })}
${b}
</svg>
`;
}
