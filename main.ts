// boostx-1224-entry — make.fun "Boost make.fun's newest posts on X"
// (boost-x-daily-20261224-2000, the 24 Dec round).
//
// The entry itself is a small set of quote posts on X. This repo names
// them in POSTS.json at the root; the program below reads that list,
// checks it against the round's shape, and writes a canonical copy to
// the output directory. Same input, same bytes out, every run. Node
// standard library only, no network, nothing read outside the repo.
//
// Shape enforced here, mirroring the bounty: at most four posts, each
// an x.com / twitter.com status address, all from a single account,
// none repeated. While the quotes are still being posted the list may
// be empty; the submitted entry names between one and four.

import { mkdirSync, readFileSync, writeFileSync } from "node:fs";
import { join, resolve } from "node:path";

// https://x.com/<handle>/status/<id>, tolerating a www./mobile. prefix
// and a trailing query string or fragment, which carry no meaning here.
const STATUS_ADDRESS =
  /^https:\/\/(?:www\.|mobile\.)?(?:x\.com|twitter\.com)\/([A-Za-z0-9_]{1,15})\/status\/(\d+)(?:[?#].*)?$/;

const botDir = resolve(process.env.MAKEFUN_BOT_DIR ?? process.cwd());
const outDir = resolve(process.env.MAKEFUN_OUTPUT_DIR ?? "/output");

function die(reason: string): never {
  console.error(`boostx-1224-entry: ${reason}`);
  process.exit(1);
}

let document: unknown;
try {
  document = JSON.parse(readFileSync(join(botDir, "POSTS.json"), "utf8"));
} catch {
  die("POSTS.json is missing or not valid JSON");
}
if (typeof document !== "object" || document === null || Array.isArray(document)) {
  die('POSTS.json must be an object like {"posts": [...]}');
}

const entries = (document as { posts?: unknown }).posts;
if (!Array.isArray(entries)) die('POSTS.json must hold a "posts" array');
if (entries.length > 4) die(`at most 4 posts allowed, got ${entries.length}`);

const posts: string[] = [];
const seen = new Set<string>();
let account: string | null = null;
for (const entry of entries) {
  if (typeof entry !== "string") die("every post must be a string address");
  const match = STATUS_ADDRESS.exec(entry.trim());
  if (!match) die(`not an X status address: ${entry}`);
  const [, handle, id] = match;
  if (account === null) account = handle.toLowerCase();
  if (handle.toLowerCase() !== account) {
    die(`posts must come from one account, saw ${account} and ${handle}`);
  }
  if (seen.has(id)) die(`post named twice: ${id}`);
  seen.add(id);
  posts.push(`https://x.com/${handle}/status/${id}`);
}

mkdirSync(outDir, { recursive: true });
writeFileSync(join(outDir, "POSTS.json"), JSON.stringify({ posts }, null, 2) + "\n");
// A plain-text twin of the list, one address per line, so a reader who
// never opens JSON still sees exactly which posts the entry names.
const listing =
  posts.length === 0
    ? "boostx-1224-entry: no posts named yet\n"
    : posts.map((post) => `${post}\n`).join("");
writeFileSync(join(outDir, "entry.txt"), listing);
console.log(`boostx-1224-entry: ${posts.length} post(s) validated`);
