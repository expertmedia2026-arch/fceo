const fs = require("fs");
const path = require("path");

function walk(dir, files = []) {
  for (const entry of fs.readdirSync(dir, { withFileTypes: true })) {
    const p = path.join(dir, entry.name);
    if (entry.isDirectory()) walk(p, files);
    else if (/\.(tsx|ts|jsx|js)$/.test(entry.name)) files.push(p);
  }
  return files;
}

const root = path.join("app", "(site)");
const files = walk(root);
let changed = 0;

for (const file of files) {
  let src = fs.readFileSync(file, "utf8");
  const before = src;

  src = src.replace(/from\s+["']((?:\.\.\/)+)(components|lib)\//g, (m, dots, folder) => {
    return `from "${dots}../${folder}/`;
  });
  src = src.replace(/from\s+["']\.\/components\//g, 'from "../components/');

  src = src.replace(/^import\s+Navbar\s+from\s+["'][^"']+["'];?\r?\n/gm, "");
  src = src.replace(/^import\s+Footer\s+from\s+["'][^"']+["'];?\r?\n/gm, "");

  src = src.replace(/\s*<Navbar\s*\/>\r?\n?/g, "\n");
  src = src.replace(/\s*<Footer\s*\/>\r?\n?/g, "\n");

  if (src !== before) {
    fs.writeFileSync(file, src);
    changed += 1;
    console.log("updated", file);
  }
}

console.log("files changed:", changed);
