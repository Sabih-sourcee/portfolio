import type { Metadata } from "next";
import type { ReactElement } from "react";
import Link from "next/link";
import { notFound } from "next/navigation";
import { Footer } from "@/components/Footer";
import { HeadJsonLd } from "@/components/HeadJsonLd";
import { Header } from "@/components/Header";
import { JsonLd } from "@/components/JsonLd";
import { siteConfig } from "@/config/site";
import {
	faqAnswerText,
	getPost,
	isConcretePublishDate,
	postCanonical,
	posts,
	visiblePostDate,
	type PostBlock,
} from "@/data/posts";
import { buildMetadata } from "@/lib/metadata";
import { personId } from "@/lib/schema";

export function generateStaticParams() {
	return posts.map((post) => ({ slug: post.slug }));
}

export async function generateMetadata({ params }: { params: Promise<{ slug: string }> }): Promise<Metadata> {
	const { slug } = await params;
	const post = getPost(slug);
	if (!post) return { title: "Not found" };

	const image = post.blocks.find((block) => block.type === "image");
	const ogImage = image
		? { url: image.src, width: image.width, height: image.height, alt: image.alt }
		: undefined;

	return buildMetadata({
		title: post.exactTitle ? post.title : `${post.title} | ${siteConfig.author.name}`,
		description: post.description,
		path: `/blog/${post.slug}/`,
		canonical: post.canonical,
		type: "article",
		publishedTime: isConcretePublishDate(post.published) ? post.published : undefined,
		image: ogImage,
		card: image ? "summary_large_image" : "summary",
	});
}

const ARABIC_PHRASE = "ما شاء الله";

/** Same-site blog links stay on this deployment so they resolve with the post they point at. */
function internalBlogPath(href: string): string | null {
	const origin = "https://sabihrehman.tech";
	if (!href.startsWith(`${origin}/`)) return null;
	const path = href.slice(origin.length);
	return path.startsWith("/blog/") ? path : null;
}

function renderPlain(text: string, keyRef: { n: number }): Array<string | ReactElement> {
	if (!text.includes(ARABIC_PHRASE)) return text ? [text] : [];
	const parts = text.split(ARABIC_PHRASE);
	const nodes: Array<string | ReactElement> = [];
	parts.forEach((part, index) => {
		if (part) nodes.push(part);
		if (index < parts.length - 1) {
			nodes.push(
				<span key={keyRef.n++} dir='rtl'>
					{ARABIC_PHRASE}
				</span>
			);
		}
	});
	return nodes;
}

function ParagraphText({ text }: { text: string }) {
	const nodes: Array<string | ReactElement> = [];
	const pattern = /\*\*([^*]+)\*\*|\[([^\]]+)\]\((https?:\/\/[^)\s]+)\)/g;
	let lastIndex = 0;
	let match: RegExpExecArray | null;
	const keyRef = { n: 0 };

	while ((match = pattern.exec(text)) !== null) {
		if (match.index > lastIndex) {
			nodes.push(...renderPlain(text.slice(lastIndex, match.index), keyRef));
		}
		if (match[1]) {
			nodes.push(<strong key={keyRef.n++}>{match[1]}</strong>);
		} else {
			const internal = internalBlogPath(match[3]);
			if (internal) {
				nodes.push(
					<Link key={keyRef.n++} href={internal} className='link'>
						{match[2]}
					</Link>
				);
			} else {
				nodes.push(
					<a
						key={keyRef.n++}
						href={match[3]}
						className='link'
						target='_blank'
						rel='noopener noreferrer'>
						{match[2]}
					</a>
				);
			}
		}
		lastIndex = match.index + match[0].length;
	}

	if (lastIndex < text.length) {
		nodes.push(...renderPlain(text.slice(lastIndex), keyRef));
	}

	return <p className='text-sm/6'>{nodes}</p>;
}

function PostBlockView({ block }: { block: PostBlock }) {
	if (block.type === "heading") {
		return <h2 className='font-medium text-base mt-2'>{block.text}</h2>;
	}

	if (block.type === "image") {
		return (
			<img
				src={block.src}
				alt={block.alt}
				width={block.width}
				height={block.height}
				className='w-full h-auto'
			/>
		);
	}

	if (block.type === "list") {
		return (
			<ol className='list-decimal pl-5 text-sm/6 flex flex-col gap-1'>
				{block.items.map((item) => (
					<li key={item}>{item}</li>
				))}
			</ol>
		);
	}

	if (block.type === "quote") {
		return (
			<blockquote className='border-l-2 border-olive-400 dark:border-olive-600 pl-4 text-sm/6'>
				{renderPlain(block.text, { n: 0 })}
			</blockquote>
		);
	}

	if (block.type === "table") {
		return (
			<div className='w-full overflow-x-auto'>
				<table className='w-full border-collapse text-left text-sm/6'>
					<thead>
						<tr>
							{block.headers.map((header) => (
								<th
									key={header}
									scope='col'
									className='border border-olive-400 dark:border-olive-600 px-2 py-1 align-top font-medium whitespace-nowrap'>
									{header}
								</th>
							))}
						</tr>
					</thead>
					<tbody>
						{block.rows.map((row) => (
							<tr key={row[row.length - 1]}>
								{row.map((cell, index) => (
									<td
										key={`${index}-${cell}`}
										className={`border border-olive-400 dark:border-olive-600 px-2 py-1 align-top ${
											index === row.length - 1 ? "min-w-56" : "whitespace-nowrap"
										}`}>
										<ParagraphText text={cell} />
									</td>
								))}
							</tr>
						))}
					</tbody>
				</table>
			</div>
		);
	}

	return <ParagraphText text={block.text} />;
}

export default async function BlogPostPage({ params }: { params: Promise<{ slug: string }> }) {
	const { slug } = await params;
	const post = getPost(slug);
	if (!post) notFound();

	const image = post.blocks.find((block) => block.type === "image");
	const canonical = postCanonical(post);
	const shownDate = visiblePostDate(post);
	const articleJsonLd = post.jsonLd ?? {
		"@context": "https://schema.org",
		"@type": "BlogPosting",
		headline: post.title,
		description: post.description,
		image: image ? `${siteConfig.url}${image.src}` : `${siteConfig.url}${siteConfig.images.profile}`,
		datePublished: post.published,
		...(post.modified ? { dateModified: post.modified } : {}),
		author: { "@id": personId },
		publisher: { "@id": personId },
		...(post.aboutId ? { about: { "@id": post.aboutId } } : {}),
		...(post.mentions ? { mentions: { "@type": "Person", name: post.mentions.name } } : {}),
		mainEntityOfPage: { "@type": "WebPage", "@id": canonical },
		url: canonical,
		inLanguage: "en",
	};

	return (
		<div className='bg-olive-100 dark:bg-olive-900 min-h-screen w-full flex justify-center py-10'>
			{post.jsonLd ? (
				<HeadJsonLd data={post.jsonLd} id={post.slug} />
			) : (
				<JsonLd data={articleJsonLd} />
			)}
			{!post.jsonLd && post.faq && post.faq.length > 0 ? (
				<JsonLd
					data={{
						"@context": "https://schema.org",
						"@type": "FAQPage",
						mainEntity: post.faq.map((item) => ({
							"@type": "Question",
							name: item.question,
							acceptedAnswer: {
								"@type": "Answer",
								text: faqAnswerText(item.answer),
							},
						})),
					}}
				/>
			) : null}
			<div className='flex flex-col gap-6 items-center w-full max-w-xl px-4 m-0'>
				<Header activePage='blog' />
				<article className='w-full flex flex-col gap-4 text-olive-800 dark:text-olive-100'>
					<h1 className='font-medium text-xl'>{post.h1 ?? post.title}</h1>
					{shownDate ? <p className='text-sm text-olive-500 font-mono uppercase'>{shownDate}</p> : null}
					<div className='article-body flex flex-col gap-4'>
						{post.blocks.map((block, index) => (
							<PostBlockView key={`${block.type}-${index}`} block={block} />
						))}
					</div>
					<p className='text-sm'>
						<Link href='/blog' className='link'>
							All posts
						</Link>
					</p>
				</article>
				<Footer />
			</div>
		</div>
	);
}
