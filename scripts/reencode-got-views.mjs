import { execSync } from "child_process";
import fs from "fs";

const files = [
  ["src/app/page.tsx", "src/components/tsushima/TsushimaHomeView.tsx", "TsushimaHomeView"],
  ["src/app/map/page.tsx", "src/components/tsushima/TsushimaMapView.tsx", "TsushimaMapView"],
  ["src/app/mythic/page.tsx", "src/components/tsushima/TsushimaMythicView.tsx", "TsushimaMythicView"],
  ["src/app/gear/page.tsx", "src/components/tsushima/TsushimaGearView.tsx", "TsushimaGearView"],
  ["src/app/techniques/page.tsx", "src/components/tsushima/TsushimaTechniquesView.tsx", "TsushimaTechniquesView"],
  ["src/app/shrines/page.tsx", "src/components/tsushima/TsushimaShrinesView.tsx", "TsushimaShrinesView"],
];

for (const [srcPath, destPath, exportName] of files) {
  const raw = execSync(`git show 9f02335:${srcPath}`, { encoding: "buffer" });
  let text = raw.toString("utf8");
  if (text.charCodeAt(0) === 0xfeff) text = text.slice(1);
  text = text.replace(/export default function \w+/, `export default function ${exportName}`);
  if (exportName === "TsushimaHomeView") {
    text = text.replace(
      "import { fourStances, ghostArmorSets, sacredCharms } from \"@/lib/tsushima-lore\";",
      "import { fourStances } from \"@/lib/tsushima-lore\";"
    );
  }
  fs.writeFileSync(destPath, text, "utf8");
  console.log("wrote utf8", destPath);
}
