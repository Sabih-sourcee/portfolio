/**
 * Next adds a trailing slash to same-origin canonical and og:url when trailingSlash is on.
 * Blog posts that set an exact canonical keep that URL in JSON-LD. This makes the
 * <link rel="canonical"> and og:url tags match it.
 */
import { readdir, readFile, writeFile } from "node:fs/promises";
import { join } from "node:path";

const blogDir = join(process.cwd(), "out", "blog");
const entries = await readdir(blogDir, { withFileTypes: true });
let checked = 0;

for (const entry of entries) {
	if (!entry.isDirectory()) continue;
	const file = join(blogDir, entry.name, "index.html");
	const html = await readFile(file, "utf8");
	const scripts = html.matchAll(/<script type="application\/ld\+json">([\s\S]*?)<\/script>/g);
	let url = null;
	for (const match of scripts) {
		const data = JSON.parse(match[1]);
		if (data["@type"] === "BlogPosting" && typeof data.url === "string") url = data.url;
	}
	if (!url || url.endsWith("/")) continue;

	checked += 1;
	const slashed = `${url}/`;
	const next = html
		.replaceAll(`<link rel="canonical" href="${slashed}"/>`, `<link rel="canonical" href="${url}"/>`)
		.replaceAll(`<meta property="og:url" content="${slashed}"/>`, `<meta property="og:url" content="${url}"/>`);

	if (!next.includes(`<link rel="canonical" href="${url}"/>`) || !next.includes(`<meta property="og:url" content="${url}"/>`)) {
		console.error(`Could not align canonical for ${entry.name} to ${url}`);
		process.exit(1);
	}

	if (next !== html) {
		await writeFile(file, next);
		console.log(`aligned canonical ${url}`);
	}
}

if (checked === 0) {
	console.error("No exact post canonicals were found to check.");
	process.exit(1);
}
