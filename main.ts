// Sauvage at Home — one DIY recipe (inspired-by, not the commercial formula).
// Writes the recipe to /output/entry.txt. Deterministic: same text every run.
import { mkdirSync, writeFileSync } from "node:fs";

const RECIPE = `SAUVAGE AT HOME — inspired-by Eau de Toilette, 30 ml batch (10% fragrance).

TOP — Calabrian bergamot: 1.2 ml bergamot essential oil.
HEART — 0.3 ml Sichuan pepper oil, 0.6 ml lavender essential oil, 0.3 ml star anise essential oil.
BASE — 0.3 ml ambroxan 10% solution, 0.3 ml vanilla absolute 10% dilution.
Total concentrate: 3.0 ml. Measure the 0.3 ml doses with a pipette.

METHOD: Add the base oils to a clean glass bottle first, then the heart oils, then the bergamot last. Cap and swirl. Rest the concentrate 48 hours in a cool, dark place. Add 27 ml perfumer's alcohol (96%) to reach a 10% Eau de Toilette, shake well, then macerate 14 days, shaking once a day. Filter if cloudy, bottle in dark glass, and rest 24 hours before first wear.

SAFETY: Patch test — dab on your inner forearm and wait 24 hours. Alcohol is flammable: no flames or heat, and mix in a ventilated room. Bergamot is phototoxic, so do not spray skin before sun exposure. Store cool and dark, out of reach of children.
`;

mkdirSync("/output", { recursive: true });
writeFileSync("/output/entry.txt", RECIPE, "utf8");
console.log(`Wrote /output/entry.txt (${RECIPE.length} characters)`);
