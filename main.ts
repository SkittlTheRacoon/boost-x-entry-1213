// Day three of the make.fun Boost X bounty, entered 13 December 2026.
// One quote post lands every hour and the entry is resubmitted after
// each one; this program validates the growing list in POSTS.json.

import { readFileSync } from "node:fs";

const POST_URL = /^https:\/\/x\.com\/([A-Za-z0-9_]+)\/status\/(\d+)$/;

function loadPosts(): string[] {
  const file = new URL("./POSTS.json", import.meta.url);
  const parsed = JSON.parse(readFileSync(file, "utf8")) as { posts?: unknown };
  if (!Array.isArray(parsed.posts)) {
    throw new Error("POSTS.json must hold a posts array");
  }
  return parsed.posts.map((entry) => String(entry));
}

function checkList(posts: string[]): string {
  if (posts.length < 1 || posts.length > 4) {
    throw new Error(`expected 1 to 4 posts, found ${posts.length}`);
  }
  const seen = new Set<string>();
  let handle = "";
  for (const post of posts) {
    const match = POST_URL.exec(post);
    if (!match) throw new Error(`not an X post address: ${post}`);
    handle = handle || match[1];
    if (match[1] !== handle) throw new Error("posts come from two accounts");
    if (seen.has(match[2])) throw new Error(`duplicate post ${match[2]}`);
    seen.add(match[2]);
  }
  return handle;
}

const posts = loadPosts();
const handle = checkList(posts);
console.log(`boost-x day three: ${posts.length} post(s) by @${handle}`);
for (const post of posts) console.log(`- ${post}`);
console.log(
  posts.length === 4
    ? "all four hourly posts are in; this is the final list"
    : `${4 - posts.length} hourly post(s) still to come today`,
);
