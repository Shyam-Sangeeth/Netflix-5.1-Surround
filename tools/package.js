// Builds the release zip that is uploaded to the Edge Add-ons store, the Chrome Web Store and GitHub releases.
// It holds only the files the extension needs at run time. Folders the browser generates, such as _metadata,
// are left out: the Chrome Web Store rejects a zip that contains them.
// Usage: node tools/package.js   (needs Windows 10 or later, for its built-in tar.exe)
const fs = require("fs");
const path = require("path");
const { execFileSync } = require("child_process");

const root = path.join(__dirname, "..");
const manifest = JSON.parse(fs.readFileSync(path.join(root, "manifest.json"), "utf8"));
const files = [
  "manifest.json",
  "background.js",
  "content_script.js",
  "redirect_rules.json",
  "cadmium-playercore.js",
  "icons/icon.png",
  "icons/icon128.png",
  "LICENSE",
];

// Every file the manifest points to must be in the zip.
const referenced = [
  manifest.background.service_worker,
  ...manifest.content_scripts.flatMap((c) => c.js),
  ...manifest.declarative_net_request.rule_resources.map((r) => r.path),
  ...manifest.web_accessible_resources.flatMap((w) => w.resources),
  ...Object.values(manifest.icons),
];
for (const f of [...files, ...referenced]) {
  if (!files.includes(f)) throw new Error(`${f} is in manifest.json but not in the file list`);
  if (!fs.existsSync(path.join(root, f))) throw new Error(`Missing file: ${f}`);
}

const dist = path.join(root, "dist");
fs.mkdirSync(dist, { recursive: true });
const zip = path.join(dist, `Netflix-5.1-Surround-v${manifest.version}.zip`);

// Remove the zips of earlier versions, and folders extracted from them; each is attached to its GitHub release.
// The current version's zip is rebuilt below, and its extracted folder is kept, as a browser may be loading it.
const current = `Netflix-5.1-Surround-v${manifest.version}`;
for (const entry of fs.readdirSync(dist)) {
  if (entry === current) continue;
  if (/^Netflix-5\.1-Surround-v[\d.]+(\.zip)?$/.test(entry)) {
    fs.rmSync(path.join(dist, entry), { recursive: true, force: true });
    console.log(`Removed dist/${entry}`);
  }
}

// Windows tar.exe is bsdtar, which writes a zip when the name ends in .zip (-a) with forward-slash entry names.
const tar = path.join(process.env.SystemRoot || "C:\\Windows", "System32", "tar.exe");
execFileSync(tar, ["-a", "-c", "-f", zip, ...files], { cwd: root, stdio: "inherit" });
console.log(`Packaged ${files.length} files -> ${path.relative(root, zip)}`);
