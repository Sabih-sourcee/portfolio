"use client";

import { useServerInsertedHTML } from "next/navigation";
import { useEffect, useRef } from "react";

/**
 * Article JSON-LD for one post, placed in <head> on the static page and on client navigations.
 */
export function HeadJsonLd({ data, id }: { data: unknown; id: string }) {
	const json = JSON.stringify(data).replace(/</g, "\\u003c");
	const inserted = useRef(false);

	useServerInsertedHTML(() => {
		if (inserted.current) return null;
		inserted.current = true;
		return (
			<script type='application/ld+json' data-jsonld={id} dangerouslySetInnerHTML={{ __html: json }} />
		);
	});

	useEffect(() => {
		const selector = `script[data-jsonld="${id}"]`;
		let script = document.head.querySelector(selector);
		if (!script) {
			const created = document.createElement("script");
			created.type = "application/ld+json";
			created.dataset.jsonld = id;
			created.text = json;
			document.head.appendChild(created);
			script = created;
		}
		return () => {
			script?.remove();
		};
	}, [id, json]);

	return null;
}
