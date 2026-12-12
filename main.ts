// Boost X Daily 20261212 entry.
// Copies POSTS.json (the quote-post URLs) to the output directory so the
// make.fun scorer can read them. Node 22, standard library only.
import { copyFile, mkdir, readFile } from "node:fs/promises";
import { dirname, join } from "node:path";
import { fileURLToPath } from "node:url";

const botDir =
  process.env.MAKEFUN_BOT_DIR ?? dirname(fileURLToPath(import.meta.url));
const outputDir = process.env.MAKEFUN_OUTPUT_DIR ?? "/output";

const source = join(botDir, "POSTS.json");
const destination = join(outputDir, "POSTS.json");

await mkdir(outputDir, { recursive: true });
await copyFile(source, destination);

const parsed: unknown = JSON.parse(await readFile(destination, "utf8"));
const posts =
  parsed !== null && typeof parsed === "object" && "posts" in parsed
    ? (parsed as { posts: unknown }).posts
    : undefined;

if (!Array.isArray(posts) || posts.length < 1 || posts.length > 4) {
  throw new Error("POSTS.json \"posts\" must be an array of 1 to 4 URLs");
}
for (const post of posts) {
  if (typeof post !== "string" || post.trim() === "") {
    throw new Error("Every entry in POSTS.json \"posts\" must be a non-empty string");
  }
}

console.log(
  `Boost X Daily 20261212: copied ${posts.length} quote-post URL(s) to ${destination}`,
);
