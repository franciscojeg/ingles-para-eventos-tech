// Arma dist/index.html a partir de app/template.html y content/*.json.
// Uso: node scripts/build.mjs
import { readFileSync, writeFileSync, mkdirSync, readdirSync } from "node:fs";
import { join, dirname } from "node:path";
import { fileURLToPath } from "node:url";

const root = join(dirname(fileURLToPath(import.meta.url)), "..");
const content = {};
for (const f of readdirSync(join(root, "content")).filter(f => f.endsWith(".json")).sort()) {
  Object.assign(content, JSON.parse(readFileSync(join(root, "content", f), "utf8")));
}

// Validaciones básicas para que un aporte no rompa la app.
const errs = [];
const need = ["LEVELS","AREAS","WEAK","CATS","MODS","GRAM","TENSES","VOC","LISTEN","TOPICS","EXTRA","BANK","TIPS"];
for (const k of need) if (!(k in content)) errs.push(`Falta la clave ${k}`);
const pair = (x, where) => { if (!Array.isArray(x) || x.length !== 2 || x.some(s => typeof s !== "string" || !s.trim())) errs.push(`${where}: cada frase debe ser ["inglés","español"]`); };
if (!errs.length) {
  content.MODS.forEach((m, i) => {
    const w = `Módulo ${i + 1}`;
    if (!m.t || !m.role || !m.roleEs) errs.push(`${w}: faltan t, role o roleEs`);
    if (!Array.isArray(m.w) || m.w.length !== 4) errs.push(`${w}: "w" debe tener 4 semanas`);
    (m.p || []).forEach(x => pair(x, w));
    if (!m.p || m.p.length < 5) errs.push(`${w}: al menos 5 frases`);
  });
  for (const lv of Object.keys(content.LEVELS)) {
    if (!content.GRAM[lv] || content.GRAM[lv].length !== content.MODS.length) errs.push(`Gramática "${lv}": debe tener un tema por módulo (${content.MODS.length})`);
    if (!content.LISTEN[lv]) errs.push(`Falta LISTEN para el nivel "${lv}"`);
  }
  for (const a of Object.keys(content.AREAS)) {
    const v = content.VOC[a];
    if (!v || v.length !== 16) errs.push(`Vocabulario "${a}": debe tener 16 palabras`); else v.forEach(x => pair(x, `Vocabulario ${a}`));
  }
  content.EXTRA.forEach((x, i) => { if (!x.t || !x.role) errs.push(`Escena ${i + 1}: faltan t o role`); });
  content.BANK.forEach(([t, ps]) => (ps || []).forEach(x => pair(x, `Frases "${t}"`)));
}
if (errs.length) { console.error("Errores en content/:\n- " + errs.join("\n- ")); process.exit(1); }

const json = JSON.stringify(content).replace(/</g, "\\u003c");
const tpl = readFileSync(join(root, "app", "template.html"), "utf8");
if (!tpl.includes("/*__CONTENT__*/null")) { console.error("No encontré el marcador en app/template.html"); process.exit(1); }
mkdirSync(join(root, "dist"), { recursive: true });
writeFileSync(join(root, "dist", "index.html"), tpl.replace("/*__CONTENT__*/null", json));
console.log("Listo: dist/index.html");
