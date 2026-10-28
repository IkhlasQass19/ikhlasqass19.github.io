import { readFile, stat } from "node:fs/promises";
import { resolve } from "node:path";
import { parse } from "parse5";

const directory = resolve(process.argv[2] ?? "out");
const html = await readFile(resolve(directory, "index.html"), "utf8");
const links = new Set();
const pending = [parse(html)];

while (pending.length > 0) {
  const node = pending.pop();
  for (const { name, value } of node.attrs ?? []) {
    if ((name === "href" || name === "src") && /^\/(?!\/)/.test(value)) {
      links.add(value);
    }
  }
  pending.push(...(node.childNodes ?? []));
}

const missing = [];
for (const link of links) {
  const { pathname } = new URL(link, "https://portfolio.invalid");
  let path = resolve(directory, "." + decodeURIComponent(pathname));
  try {
    if ((await stat(path)).isDirectory()) path = resolve(path, "index.html");
    if (!(await stat(path)).isFile()) missing.push(link);
  } catch (error) {
    if (error.code !== "ENOENT" && error.code !== "ENOTDIR") throw error;
    missing.push(link);
  }
}

if (missing.length > 0) {
  console.error("Broken local export links:", missing.join(", "));
  process.exitCode = 1;
} else {
  console.log(`Verified ${links.size} local links and assets in the exported homepage.`);
}
