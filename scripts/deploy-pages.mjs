// Builds a static export and publishes it to the gh-pages branch,
// which GitHub Pages serves at https://manzi-ol.github.io/manzi-olivier-portfolio/
import { execSync } from "node:child_process";
import { cpSync, mkdirSync, rmSync, writeFileSync } from "node:fs";
import { tmpdir } from "node:os";
import { join } from "node:path";

const repo = "https://github.com/Manzi-ol/manzi-olivier-portfolio.git";
const basePath = "/manzi-olivier-portfolio";
const root = process.cwd();

console.log("Building static export...");
execSync("npm run build", {
  cwd: root,
  stdio: "inherit",
  env: { ...process.env, NEXT_EXPORT: "1", NEXT_BASE_PATH: basePath },
});

const staging = join(tmpdir(), "manzi-portfolio-gh-pages");
rmSync(staging, { recursive: true, force: true });
mkdirSync(staging, { recursive: true });
cpSync(join(root, "out"), staging, { recursive: true });
writeFileSync(join(staging, ".nojekyll"), "");

const git = (args) =>
  execSync(`git ${args}`, { cwd: staging, stdio: "inherit" });

git("init -q -b gh-pages");
git("config core.autocrlf false");
git("config core.safecrlf false");
git("add -A");
git(
  '-c user.name="Manzi Olivier" -c user.email="manzi.dior@gmail.com" commit -q -m "Deploy portfolio"',
);
git(`remote add origin ${repo}`);

// GitHub occasionally drops a push mid-transfer (HTTP 408); retry a few times.
let pushed = false;
for (let attempt = 1; attempt <= 3 && !pushed; attempt += 1) {
  try {
    git("push -f origin gh-pages");
    pushed = true;
  } catch (error) {
    if (attempt === 3) throw error;
    console.warn(`Push attempt ${attempt} failed, retrying...`);
  }
}

console.log(`\nDeployed: https://manzi-ol.github.io${basePath}/`);
