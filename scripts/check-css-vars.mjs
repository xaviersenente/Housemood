import fs from "node:fs";
import path from "node:path";

const root = path.join(process.cwd(), "src", "css");

const cssFiles = [];

function collectCssFiles(dir) {
  if (!fs.existsSync(dir)) return;

  const entries = fs.readdirSync(dir, { withFileTypes: true });

  for (const entry of entries) {
    const fullPath = path.join(dir, entry.name);
    if (entry.isDirectory()) {
      collectCssFiles(fullPath);
    } else if (entry.isFile() && fullPath.endsWith(".css")) {
      cssFiles.push(fullPath);
    }
  }
}

collectCssFiles(root);

if (cssFiles.length === 0) {
  console.log(
    "ℹ️ Aucun fichier CSS trouvé dans src/css/, vérification sautée."
  );
  process.exit(0);
}

let errors = [];
let totalVarDeclarations = 0;

// On regarde l'utilisation des variables dans les propriétés couleur
const colorPropRegex =
  /\b(color|background-color|border-color)\s*:\s*([^;]+);/gi;
const varDeclarationRegex = /--[a-z0-9-]+\s*:/gi;

for (const file of cssFiles) {
  const content = fs.readFileSync(file, "utf8");

  // Compter les déclarations de variables
  const decls = content.match(varDeclarationRegex);
  if (decls) {
    totalVarDeclarations += decls.length;
  }

  let match;
  while ((match = colorPropRegex.exec(content)) !== null) {
    const prop = match[1];
    const value = match[2].trim();

    const allowedLiterals = /^(transparent|inherit|currentColor|none)$/i;

    if (
      !value.startsWith("var(") && // pas de variable CSS
      !allowedLiterals.test(value) && // pas une valeur spéciale tolérée
      !value.startsWith("--") // pas une variable custom brute
    ) {
      errors.push(
        `${file}: propriété ${prop} utilise une valeur sans variable CSS ("${value}")`
      );
    }
  }
}

if (totalVarDeclarations === 0) {
  errors.unshift("Aucune variable CSS (--xxx) déclarée dans src/css/*.css");
}

if (errors.length) {
  console.error("❌ Problèmes d'utilisation des variables CSS :");
  for (const e of errors) {
    console.error("  - " + e);
  }
  process.exit(1);
} else {
  console.log(
    "✅ Variables CSS correctement déclarées et utilisées pour les couleurs ciblées"
  );
}
