/**
 * Next adds a trailing slash to same-origin canonical and og:url when trailingSlash is on.
 * Blog posts that set an exact canonical keep that URL in JSON-LD. This makes the
 * <link rel="canonical"> and og:url tags match it.
 *
 * The press coverage post's @graph script (BlogPosting, Person, and FAQPage) belongs
 * in <head>. Other posts keep the template's script placement.
 */
import { readdir, readFile, writeFile } from "node:fs/promises";
import { join } from "node:path";

const ARTICLE_ID = "press-coverage-smartpet#article";

function blogPostingUrl(data) {
	if (data && data["@type"] === "BlogPosting" && typeof data.url === "string") return data.url;
	if (data && Array.isArray(data["@graph"])) {
		for (const node of data["@graph"]) {
			if (node && node["@type"] === "BlogPosting" && typeof node.url === "string") return node.url;
		}
	}
	return null;
}

function moveArticleJsonLdToHead(html, name) {
	if (!html.includes(ARTICLE_ID)) return html;

	const tags = [...html.matchAll(/<script\b[^>]*type="application\/ld\+json"[^>]*>[\s\S]*?<\/script>/g)];
	const tag = tags.find((match) => match[0].includes(ARTICLE_ID));
	if (!tag) {
		console.error(`Could not find press coverage JSON-LD script in ${name}`);
		process.exit(1);
	}

	const headEnd = html.indexOf("</head>");
	if (headEnd === -1) {
		console.error(`No </head> in ${name}`);
		process.exit(1);
	}

	let next = html;
	if (tag.index > headEnd) {
		const without = html.slice(0, tag.index) + html.slice(tag.index + tag[0].length);
		const newHeadEnd = without.indexOf("</head>");
		next = `${without.slice(0, newHeadEnd)}\n${tag[0]}\n${without.slice(newHeadEnd)}`;
	}

	const placedHeadEnd = next.indexOf("</head>");
	const placedAt = next.indexOf(ARTICLE_ID);
	if (placedAt === -1 || placedAt > placedHeadEnd) {
		console.error(`JSON-LD for press coverage is not in <head> (${name})`);
		process.exit(1);
	}

	return next;
}

const blogDir = join(process.cwd(), "out", "blog");
const entries = await readdir(blogDir, { withFileTypes: true });
let checked = 0;

for (const entry of entries) {
	if (!entry.isDirectory()) continue;
	const file = join(blogDir, entry.name, "index.html");
	const html = await readFile(file, "utf8");
	const scripts = html.matchAll(/<script\b[^>]*type="application\/ld\+json"[^>]*>([\s\S]*?)<\/script>/g);
	let url = null;
	for (const match of scripts) {
		const data = JSON.parse(match[1]);
		const found = blogPostingUrl(data);
		if (found) url = found;
	}

	if (entry.name === "press-coverage-smartpet" && !url) {
		console.error("Press coverage JSON-LD is missing a BlogPosting url");
		process.exit(1);
	}

	let next = html;
	if (url && !url.endsWith("/")) {
		checked += 1;
		const slashed = `${url}/`;
		next = next
			.replaceAll(`<link rel="canonical" href="${slashed}"/>`, `<link rel="canonical" href="${url}"/>`)
			.replaceAll(`<meta property="og:url" content="${slashed}"/>`, `<meta property="og:url" content="${url}"/>`);

		if (!next.includes(`<link rel="canonical" href="${url}"/>`) || !next.includes(`<meta property="og:url" content="${url}"/>`)) {
			console.error(`Could not align canonical for ${entry.name} to ${url}`);
			process.exit(1);
		}
	}

	next = moveArticleJsonLdToHead(next, entry.name);

	if (next !== html) {
		await writeFile(file, next);
		if (url && !url.endsWith("/")) console.log(`aligned canonical ${url}`);
	}
}

if (checked === 0) {
	console.error("No exact post canonicals were found to check.");
	process.exit(1);
}
