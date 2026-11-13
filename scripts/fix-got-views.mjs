import fs from "fs";

const files = [
  ["src/components/tsushima/TsushimaHomeView.tsx", "TsushimaHomeView", true],
  ["src/components/tsushima/TsushimaMapView.tsx", "TsushimaMapView", false],
  ["src/components/tsushima/TsushimaMythicView.tsx", "TsushimaMythicView", false],
  ["src/components/tsushima/TsushimaGearView.tsx", "TsushimaGearView", false],
  ["src/components/tsushima/TsushimaTechniquesView.tsx", "TsushimaTechniquesView", false],
  ["src/components/tsushima/TsushimaShrinesView.tsx", "TsushimaShrinesView", false],
];

for (const [file, name, fixHome] of files) {
  let buf = fs.readFileSync(file);
  if (buf[0] === 0xef && buf[1] === 0xbb && buf[2] === 0xbf) {
    buf = buf.subarray(3);
  }
  let text = buf.toString("utf8");
  if (text.charCodeAt(0) === 0xfeff) text = text.slice(1);
  text = text.replace(/export default function \w+/, `export default function ${name}`);
  if (fixHome) {
    text = text.replace(
      "import { fourStances, ghostArmorSets, sacredCharms } from \"@/lib/tsushima-lore\";",
      "import { fourStances } from \"@/lib/tsushima-lore\";"
    );
  }
  fs.writeFileSync(file, text);
  console.log("ok", name);
}
