import type { Metadata } from "next";
import { getCanonicalUrl, siteConfig } from "@/config/site";

export const portraitImage = {
	url: siteConfig.images.profile,
	width: 1024,
	height: 1024,
	alt: "Portrait of Sabih Ur Rehman",
};

export function buildMetadata({
	title,
	description,
	path,
	canonical: canonicalOverride,
	type = "website",
	publishedTime,
	image = portraitImage,
	card = "summary",
}: {
	title: string;
	description: string;
	path: string;
	/** Absolute canonical. When omitted, the canonical is the site URL for `path`. */
	canonical?: string;
	type?: "website" | "article";
	publishedTime?: string;
	image?: { url: string; width: number; height: number; alt: string };
	card?: "summary" | "summary_large_image";
}): Metadata {
	const canonical = canonicalOverride ?? getCanonicalUrl(path);
	const shared = {
		title,
		description,
		url: canonical,
		siteName: siteConfig.author.name,
		locale: "en_US",
		images: [image],
	};

	return {
		title: { absolute: title },
		description,
		alternates: { canonical },
		openGraph:
			type === "article"
				? {
						...shared,
						type: "article",
						publishedTime,
						authors: [siteConfig.author.name],
					}
				: {
						...shared,
						type: "website",
					},
		twitter: {
			card,
			title,
			description,
			images: [image.url],
		},
	};
}
