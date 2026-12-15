import Link from "next/link";
import { getPost } from "@/data/posts";

const HOME_POSTS = ["starting-hisar-labs", "bjorn-linkedin-post-pakistan"] as const;

/** Homepage links to the new posts, in the same plain list style as Press. */
export function BlogLinkSection() {
	const items = HOME_POSTS.map((slug) => getPost(slug)).filter((post) => post != null);
	if (items.length === 0) return null;

	return (
		<div className='flex flex-col gap-3 items-start relative shrink-0 w-full' id='blog-link'>
			<p className='text-olive-400 dark:text-olive-600 text-sm mb-3 uppercase font-mono'>Blog</p>
			<ul className='flex flex-col gap-3 w-full list-disc pl-5 marker:text-olive-500'>
				{items.map((post) => (
					<li key={post.slug} className='text-sm text-olive-800 dark:text-olive-100'>
						<Link href={`/blog/${post.slug}`} className='font-semibold hover:underline underline-offset-4'>
							{post.title}
						</Link>
					</li>
				))}
			</ul>
		</div>
	);
}
