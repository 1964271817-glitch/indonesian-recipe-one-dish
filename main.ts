import { writeFileSync, mkdirSync } from "node:fs";
import { join } from "node:path";

const ENTRY =
  "Nasi Goreng — Indonesia's smoky late-night fried rice.\n" +
  "\n" +
  "Serves 2. Ingredients: 2 cups cold day-old jasmine rice; 2 tbsp kecap manis; 1 tbsp soy sauce; 2 eggs; 150 g chicken thigh, diced; 3 shallots, 3 garlic cloves, 2 red chillies; 1 tsp shrimp paste (terasi); 1 tsp tamarind paste; 2 spring onions; cucumber and tomato; oil.\n" +
  "\n" +
  "1. Fry the eggs sunny-side up; set aside.\n" +
  "2. Pound shallots, garlic, chillies and shrimp paste into a rough paste.\n" +
  "3. Heat oil in a wok on high; fry the paste 1 minute until fragrant.\n" +
  "4. Add chicken; cook until done.\n" +
  "5. Add rice; break up clumps and toss 2 minutes.\n" +
  "6. Stir in kecap manis, soy sauce and tamarind; fry 2 more minutes until the rice turns dark and smells smoky.\n" +
  "7. Serve topped with the egg, spring onions, cucumber and tomato, with prawn crackers on the side.\n" +
  "\n" +
  "Done right, every grain stays separate and glossy with kecap, with a whisper of wok smoke in each bite.";

if (ENTRY.length < 1 || ENTRY.length > 1000) {
  throw new Error(`Entry must be 1-1000 chars, got ${ENTRY.length}`);
}
if (ENTRY.trim().length === 0) {
  throw new Error("Entry must not be only whitespace");
}
for (const need of ["Nasi Goreng", "kecap manis", "Ingredients", "1."]) {
  if (!ENTRY.includes(need)) {
    throw new Error(`Entry is missing required part: ${need}`);
  }
}
// A recipe needs real steps, not just a dish name: require 3+ numbered steps.
const steps = ENTRY.match(/^[1-9]\. /gm) ?? [];
if (steps.length < 3) {
  throw new Error(`Entry must have at least 3 numbered steps, got ${steps.length}`);
}

const outDir = process.env.MAKEFUN_OUTPUT_DIR ?? "/output";
mkdirSync(outDir, { recursive: true });
writeFileSync(join(outDir, "entry.txt"), ENTRY, "utf8");
console.log(`Entry written (${ENTRY.length} chars) to ${join(outDir, "entry.txt")}`);
