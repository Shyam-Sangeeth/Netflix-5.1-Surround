// Builds cadmium-playercore.js from a downloaded Netflix player build.
// The download is formatted with Prettier, then the extension's patches are applied.
// Usage: node tools/patch-player.js <downloaded-cadmium-playercore.js> [out.js]
const fs = require("fs");
const path = require("path");
const { execSync } = require("child_process");

const [src, out = path.join(__dirname, "..", "cadmium-playercore.js")] = process.argv.slice(2);
if (!src) {
  console.error("Usage: node tools/patch-player.js <downloaded-cadmium-playercore.js> [out.js]");
  process.exit(1);
}

let code = execSync(`npx --yes prettier@3.3.3 --stdin-filepath player.js`, {
  input: fs.readFileSync(src, "utf8"),
  encoding: "utf8",
  maxBuffer: 64 * 1024 * 1024,
});

const patches = [
  // 5.1 audio: request the HE-AAC 5.1 profile alongside the device's own list, and drop xHE-AAC. On Windows the player
  // asks for xHE-AAC (mp4a.40.42) for stereo, but the 5.1 tracks are HE-AAC (mp4a.40.5), so picking a stereo track
  // during a 5.1 title changed the codec mid-stream and Netflix stopped with an error. With xHE-AAC dropped, stereo
  // tracks come as HE-AAC too and switching tracks keeps the same codec.
  [
    /(\.concat\(\[`BIF240`, `BIF320`\]\)\s*\.filter\(Boolean\))(,)/,
    "$1\n                  .filter((p) => p !== `xheaac-dash`)\n                  .concat([`heaac-5.1-dash`])$2",
  ],
  // Buffering settings (introduced in v1.2.0).
  [/(maxPrebufSize: \[`maxPrebufSize`, )5e4\]/, "$145e3]"],
  [/(minPrebufSize: \[`minPrebufSize`, )5756\]/, "$17800]"],
  [/(minRequiredBuffer: \[`minRequiredBuffer`, )2e4\]/, "$13e4]"],
  [/(defaultThroughput: \[`defaultThroughput`, )1537\]/, "$1void 0]"],
  [/(minInitVideoBitrate: \[`minInitVideoBitrate`, )-1 \/ 0\]/, "$1560]"],
  [/(minAcceptableVideoBitrate: \[`minAcceptableVideoBitrate`, )-1 \/ 0\]/, "$1235]"],
  [/(paceRateSelectorAlgorithm: \[\s*`paceRateSelectorAlgorithm`,\s*)`regression`/, "$1`default`"],
  [
    /(clientPacingParams: \[\s*`clientPacingParams`,\s*)\{ minRequiredBuffer: 0, rateDiscountFactors: \[1, 1, 1\] \}/,
    "$1{ minRequiredBuffer: 3e4, rateDiscountFactors: [2, 2, 3] }",
  ],
];

// Each patch must match exactly once, so a changed player build fails loudly instead of half-patching.
for (const [re, rep] of patches) {
  const hits = code.match(new RegExp(re.source, "g")) || [];
  if (hits.length !== 1) {
    console.error(`Expected 1 match, got ${hits.length}: ${re}`);
    process.exit(1);
  }
  code = code.replace(re, rep);
}

fs.writeFileSync(out, code);
console.log(`Applied ${patches.length} patches -> ${out}`);
