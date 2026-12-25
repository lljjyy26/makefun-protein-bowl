export const slug =
  "u-bryanphan-one-bowl-five-minutes-best-high-protein-88478700";
export const repo = "lljjyy26/makefun-protein-bowl";
export const owner = "lljjyy26";
export const wallet = "56HzxpfTX1rQ5ED14YghAWEyxXNEA5GwJfsxVBXvvYRR";

export const title = "One Bowl, Five Minutes: Best High-Protein Bowl";
export const sentence =
  "Whisk 200g Greek yogurt (20g protein) and 30g chocolate whey (24g); fold in 100g cottage cheese (11g), 80g frozen cherries, 15g chia. Cold cheesecake bowl: 57g protein, 4 minutes.";

export interface Ingredient {
  name: string;
  amount: string;
  proteinGrams: number;
}

export const ingredients: Ingredient[] = [
  { name: "Greek yogurt", amount: "200g", proteinGrams: 20 },
  { name: "Chocolate whey", amount: "30g", proteinGrams: 24 },
  { name: "Cottage cheese", amount: "100g", proteinGrams: 11 },
  { name: "Frozen cherries", amount: "80g", proteinGrams: 0 },
  { name: "Chia seeds", amount: "15g", proteinGrams: 2 },
];

export const steps: string[] = [
  "Whisk the Greek yogurt and chocolate whey until smooth, with no dry pockets.",
  "Fold in the cottage cheese so the bowl keeps a cheesecake-like texture.",
  "Fold in the frozen cherries and chia seeds.",
  "Rest briefly so the chia starts to thicken, then eat cold straight from the bowl.",
];

export const totalProteinGrams = ingredients.reduce(
  (sum, ingredient) => sum + ingredient.proteinGrams,
  0,
);
export const minutes = 4;

export function validateRecipe(): string[] {
  const checks: string[] = [];
  if (totalProteinGrams !== 57) {
    throw new Error(`Expected 57g protein, got ${totalProteinGrams}g`);
  }
  checks.push("protein total is 57g");
  if (minutes !== 4) {
    throw new Error(`Expected 4 minutes, got ${minutes}`);
  }
  checks.push("time is 4 minutes");
  if (ingredients.length !== 5) {
    throw new Error(`Expected 5 ingredients, got ${ingredients.length}`);
  }
  checks.push("five ingredients, one bowl");
  for (const required of ["200g Greek yogurt", "30g chocolate whey", "100g cottage cheese", "80g frozen cherries", "15g chia"]) {
    if (!sentence.includes(required)) {
      throw new Error(`Sentence is missing: ${required}`);
    }
  }
  checks.push("sentence keeps every amount");
  return checks;
}

export function render(): string {
  const ingredientLines = ingredients
    .map(
      (ingredient) =>
        `- ${ingredient.amount} ${ingredient.name} (${ingredient.proteinGrams}g protein)`,
    )
    .join("\n");
  const stepLines = steps
    .map((step, index) => `${index + 1}. ${step}`)
    .join("\n");

  return [
    title,
    "",
    sentence,
    "",
    "Ingredients",
    ingredientLines,
    "",
    "Method",
    stepLines,
    "",
    `Total: ${totalProteinGrams}g protein, ${minutes} minutes, one bowl.`,
    `Slug: ${slug}`,
    `Repo: ${repo}`,
    `Owner: ${owner}`,
    `Wallet: ${wallet}`,
  ].join("\n");
}

export const summary = {
  slug,
  repo,
  owner,
  wallet,
  title,
  sentence,
  totalProteinGrams,
  minutes,
  bowls: 1,
  proteinBreakdown: ingredients.map((ingredient) => ({
    name: ingredient.name,
    amount: ingredient.amount,
    proteinGrams: ingredient.proteinGrams,
  })),
};

export default function main(): string {
  validateRecipe();
  return render();
}

if (typeof process !== "undefined" && process.argv[1]?.endsWith("main.ts")) {
  console.log(render());
}

import { mkdirSync, writeFileSync } from "node:fs";
import { join } from "node:path";

export function writeEntry(): string {
  validateRecipe();
  const outputDir = process.env.MAKEFUN_OUTPUT_DIR ?? "/output";
  mkdirSync(outputDir, { recursive: true });
  const outputPath = join(outputDir, "entry.txt");
  writeFileSync(outputPath, sentence, "utf8");
  return outputPath;
}

writeEntry();
