import * as fs from "node:fs";
import * as path from "node:path";

const recipeLines: string[] = [
  "Perfect Iced Matcha Latte (grams): Sift 4g ceremonial matcha into a bowl.",
  "Add 40g hot water at 75-80°C, whisk in a fast W motion 20-30 seconds",
  "until frothy with no lumps. Stir 10g honey or sugar syrup into 150g cold",
  "milk until dissolved, pour over 100g ice in a tall glass. Slowly pour the",
  "matcha over the ice so it layers on top; stir before drinking. Tip: water above 80°C scalds",
  "matcha bitter—keep 75-80°C and a 1:10 matcha-to-water ratio.",
];

const recipe: string = recipeLines.join(" ");
const outputDir: string = process.env.MAKEFUN_OUTPUT_DIR || "/output";
const outputPath: string = path.join(outputDir, "entry.txt");

fs.mkdirSync(outputDir, { recursive: true });
fs.writeFileSync(outputPath, recipe, "utf-8");

console.log(`Wrote ${recipe.length} characters to ${outputPath}`);
console.log(recipe);
