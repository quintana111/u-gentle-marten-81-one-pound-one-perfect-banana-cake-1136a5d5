import { existsSync, mkdirSync, statSync, writeFileSync } from "node:fs";
import { dirname, join } from "node:path";
import { fileURLToPath } from "node:url";

const RECIPE = [
  "One-Pound Banana Cake",
  "Ingredients: 1 lb (454 g) flour; 1 lb (454 g) butter; 1 lb (454 g) sugar; 1 lb (454 g) eggs (about 8 large); 1 lb (454 g) very ripe bananas (about 3 large, mashed); 2 tsp baking soda; 1 tsp salt; 2 tsp vanilla.",
  "1. Heat oven to 175°C (350°F). Grease a 9×5 in (23×13 cm) loaf pan.",
  "2. Beat butter and sugar until pale and fluffy, about 4 minutes.",
  "3. Beat in eggs one at a time, then vanilla and mashed bananas.",
  "4. Fold in flour, baking soda and salt with 10 strokes — don't overmix.",
  "5. Bake 60–70 minutes until a skewer comes out clean, the top springs back and the loaf is deep golden.",
  "Golden, crackled top; tender crumb that stays moist for days; deep caramel-banana smell; banana flavour in every bite.",
  "Vary: fold in walnuts or chocolate chips; add a cinnamon swirl.",
  "Tips: use bananas black-freckled, not yellow; room-temperature butter and eggs so the batter emulsifies and rises evenly; don't overmix once flour goes in — 10 strokes.",
].join("\n");

const scriptDir = dirname(fileURLToPath(import.meta.url));
void scriptDir;

function resolveOutputPath(): string {
  const makefunDir = process.env.MAKEFUN_OUTPUT_DIR;
  if (makefunDir) return join(makefunDir, "entry.txt");
  const outputPath = process.env.OUTPUT_PATH;
  if (outputPath) return outputPath;
  const arg = process.argv[2];
  if (arg) {
    if (existsSync(arg) && statSync(arg).isDirectory()) return join(arg, "entry.txt");
    return arg.endsWith(".txt") ? arg : join(arg, "entry.txt");
  }
  return "/output/entry.txt";
}

const outPath = resolveOutputPath();
mkdirSync(dirname(outPath), { recursive: true });
writeFileSync(outPath, RECIPE, "utf8");
