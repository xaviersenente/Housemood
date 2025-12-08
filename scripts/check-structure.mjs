import fs from "node:fs";
import path from "node:path";

const cwd = process.cwd();

const requiredFiles = [
  "index.html",
  "about.html",
  "contact.html",
  "portfolio.html",
  "project.html",
  "404.html",
];

const requiredDirs = ["assets", "src"];

const errors = [];

// Fichiers obligatoires à la racine
for (const file of requiredFiles) {
  const p = path.join(cwd, file);
  if (!fs.existsSync(p)) {
    errors.push(`Fichier manquant à la racine : ${file}`);
  }
}

// Dossiers obligatoires
for (const dir of requiredDirs) {
  const p = path.join(cwd, dir);
  if (!fs.existsSync(p)) {
    errors.push(`Dossier manquant : ${dir}/`);
  }
}

// Sous-dossiers dans src (architecture moderne)
const srcSubDirs = ["css", "js"];
for (const sub of srcSubDirs) {
  const p = path.join(cwd, "src", sub);
  if (!fs.existsSync(p)) {
    errors.push(`Dossier manquant : src/${sub}/`);
  }
}

// Sous-dossiers dans assets (images, favicons, icônes)
const assetSubDirs = ["img", "favicons"];
for (const sub of assetSubDirs) {
  const p = path.join(cwd, "assets", sub);
  if (!fs.existsSync(p)) {
    errors.push(`Dossier manquant : assets/${sub}/`);
  }
}

if (errors.length) {
  console.error("❌ Structure invalide :");
  for (const e of errors) {
    console.error("  - " + e);
  }
  process.exit(1);
} else {
  console.log("✅ Structure de fichiers OK");
}
