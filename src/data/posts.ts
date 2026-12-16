/**
 * Blog posts. To add one, copy an existing object and replace the slug,
 * title, description, date, and blocks. Then run `npm run build`.
 * Paragraph text may include markdown links: [label](https://example.com)
 * and bold: **phrase**. Cell text in a table may include those links too.
 */
import { getCanonicalUrl } from "@/config/site";

export type PostBlock =
	| { type: "heading"; text: string }
	| { type: "paragraph"; text: string }
	| { type: "list"; items: string[] }
	| { type: "quote"; text: string }
	| { type: "table"; headers: string[]; rows: string[][] }
	| { type: "image"; src: string; alt: string; width: number; height: number };

export interface FaqItem {
	question: string;
	/** Answer wording. May include one markdown link, rendered on the page and stripped to its label in FAQPage JSON-LD. */
	answer: string;
}

export interface Post {
	slug: string;
	title: string;
	/** Used for the meta description and link previews. */
	description: string;
	/** Optional label such as "November 2026". Leave empty if there is no date. */
	date: string;
	/** ISO date, or the publish-date placeholder, for BlogPosting schema. Not shown while it is a placeholder. */
	published?: string;
	/** BlogPosting dateModified. Not shown on the page. */
	modified?: string;
	/** Absolute canonical URL. Defaults to the site URL for this slug. */
	canonical?: string;
	/** Use `title` as the document title with no site-name suffix. */
	exactTitle?: boolean;
	/** Visible h1 when it differs from the document title. */
	h1?: string;
	/**
	 * BlogPosting and FAQPage JSON-LD for this post.
	 * When set, it is the article schema instead of the shared template scripts.
	 */
	jsonLd?: unknown;
	/** Schema.org about @id. */
	aboutId?: string;
	/** BlogPosting mentions. A single Person, matching the post's subject. */
	mentions?: { name: string };
	faq?: FaqItem[];
	blocks: PostBlock[];
}

const PUBLISH_DATE_MONTHS = [
	"January",
	"February",
	"March",
	"April",
	"May",
	"June",
	"July",
	"August",
	"September",
	"October",
	"November",
	"December",
];

/** True when `value` is a real YYYY-MM-DD, not the publish-date placeholder. */
export function isConcretePublishDate(value: string | undefined): value is string {
	return !!value && /^\d{4}-\d{2}-\d{2}$/.test(value);
}

/** Visible date label. Empty while the publish date is still the placeholder. */
export function visiblePostDate(post: Post): string {
	if (post.date && !post.date.includes("[[PUBLISH DATE")) return post.date;
	if (!isConcretePublishDate(post.published)) return "";
	const [year, month, day] = post.published.split("-");
	return `${Number(day)} ${PUBLISH_DATE_MONTHS[Number(month) - 1]} ${year}`;
}

export function postCanonical(post: Post): string {
	return post.canonical ?? getCanonicalUrl(`/blog/${post.slug}/`);
}

/** FAQ answer as plain words. Markdown links become their label. */
export function faqAnswerText(answer: string): string {
	return answer.replace(/\[([^\]]+)\]\((https?:\/\/[^)\s]+)\)/g, "$1");
}

function faqBlocks(items: FaqItem[]): PostBlock[] {
	const blocks: PostBlock[] = [{ type: "heading", text: "FAQ" }];
	for (const item of items) {
		blocks.push({ type: "paragraph", text: `**${item.question}**` });
		blocks.push({ type: "paragraph", text: item.answer });
	}
	return blocks;
}

/**
 * Publish date for "How I Started Hisar Labs as a 16-Year-Old AI Engineer".
 * datePublished and dateModified. Shown on the page because other posts show a date.
 */
export const HISAR_LABS_POST_PUBLISH_DATE = "2026-12-15";

/**
 * Publish date for "How One LinkedIn Post About Pakistan Put My Work in Front of 80,000 People".
 * datePublished and dateModified. Shown on the page because other posts show a date.
 */
export const BJORN_LINKEDIN_POST_PUBLISH_DATE = "2026-12-15";

const hisarLabsFaq: FaqItem[] = [
	{
		question: "Who founded Hisar Labs?",
		answer:
			"Hisar Labs was founded by Sabih Ur Rehman, a 16-year-old AI engineer and young founder in Karachi, Pakistan, on 8 December 2026.",
	},
	{
		question: "Why is it called Hisar Labs?",
		answer:
			"It started as Keepveil, but mentors said the name was hard to spell, so it was renamed Hisar Labs on 9 December 2026. Hisar means fort.",
	},
	{
		question: "What was the first thing Sabih built for Hisar Labs?",
		answer:
			"Hisar Clinical AI, a working demo for doctors built on an open clinical knowledge base, using small Gemma-family models he fine-tuned himself.",
	},
	{
		question: "Where can I read the company's own story?",
		answer:
			"On the Hisar Labs blog: [How Hisar Labs started](https://hisarlabs.sabihrehman.tech/blog/how-hisar-labs-started).",
	},
];

const bjornFaq: FaqItem[] = [
	{
		question: "Who is Sabih Ur Rehman?",
		answer:
			"Sabih Ur Rehman is a 16-year-old AI engineer and young founder from Karachi, Pakistan, and the founder of Hisar Labs.",
	},
	{
		question: "What did Bjorn Ali Goransson say about Sabih Ur Rehman?",
		answer:
			"In a LinkedIn post he wrote, \"People like this are so impressive. How does Pakistan produce them? ما شاء الله\", and mentioned Sabih.",
	},
	{
		question: "How many views did the post get?",
		answer:
			"According to Sabih, the post passed 80,000 views, his profile passed 4,000 views, and he gained more than 600 followers.",
	},
];

/**
 * Publish date for the Smartpet press coverage post.
 * datePublished and dateModified. Shown on the page because other posts show a date.
 */
export const PRESS_COVERAGE_POST_PUBLISH_DATE = "2026-12-16";

const pressCoverageFaq: FaqItem[] = [
	{
		question: "Who is Sabih Ur Rehman?",
		answer:
			"Sabih Ur Rehman is a 16-year-old AI engineer and young founder from Karachi, Pakistan, who built the voice AI tutor Smartpet and founded Hisar Labs.",
	},
	{
		question: "What is Smartpet?",
		answer:
			"Smartpet is a web-based voice AI tutor for complete beginners that asks for your name and goal, breaks the goal into 10 simple steps, and guides you through them in your preferred language.",
	},
	{
		question: "Which outlets have covered Smartpet?",
		answer:
			"Smartpet has been covered by 8 news sites (TechJuice, ITInsider, TecSpectrum, NewzTodays, NationPulse, ADN News, PakistanBuzz and DealBeat) and 3 social media pages (NewzTodays and Facts PK on Instagram, and SPIN IDG on LinkedIn).",
	},
	{
		question: "Did Smartpet get into Y Combinator?",
		answer:
			"No outcome has been announced; Sabih has applied to Y Combinator with Smartpet, and an application is not an acceptance.",
	},
	{
		question: "Where can I try Smartpet?",
		answer: "You can try Smartpet at [smartpet.sabihrehman.tech](https://smartpet.sabihrehman.tech/).",
	},
];

const pressCoverageJsonLd = {
	"@context": "https://schema.org",
	"@graph": [
		{
			"@type": "BlogPosting",
			"@id": "https://sabihrehman.tech/blog/press-coverage-smartpet#article",
			headline: "Where Smartpet and I Have Been Featured: The Press Coverage of Sabih Ur Rehman",
			description:
				"Sabih Ur Rehman, a 16-year-old and young AI engineer in Karachi, Pakistan, on the 8 news sites and 3 social pages that covered his AI tutor Smartpet.",
			url: "https://sabihrehman.tech/blog/press-coverage-smartpet",
			mainEntityOfPage: "https://sabihrehman.tech/blog/press-coverage-smartpet",
			datePublished: PRESS_COVERAGE_POST_PUBLISH_DATE,
			dateModified: PRESS_COVERAGE_POST_PUBLISH_DATE,
			inLanguage: "en",
			author: { "@id": "https://sabihrehman.tech/#person" },
			publisher: { "@id": "https://sabihrehman.tech/#person" },
			about: [
				{ "@id": "https://sabihrehman.tech/#person" },
				{
					"@type": "SoftwareApplication",
					name: "Smartpet",
					url: "https://smartpet.sabihrehman.tech/",
					applicationCategory: "EducationalApplication",
					creator: { "@id": "https://sabihrehman.tech/#person" },
				},
			],
			citation: [
				"https://www.techjuice.pk/sabih-ur-rehman-smartpet-ai-tutor-karachi/",
				"https://itinsider.pk/ai-tutor-smartpet-karachi-teen/",
				"https://tecspectrum.com/startup-profiles/16-year-old-karachi-developer-builds-ai-tutor-for-global-markets/",
				"https://newztodays.com/karachi-teen-develops-ai-tutor-smartpet-applies-to-y-combinator/",
				"https://nationpulse.uk/karachi-teenager-builds-smartpet-ai-tutor-to-break-goals-into-10-steps",
				"https://adnnews.tv/karachi-teen-builds-ai-tutor-smartpet/",
				"https://pakistanbuzz.pk/karachi-teen-smartpet-ai-tutor/",
				"https://dealbeat.ink/karachi-teen-builds-smartpet-to-guide-first-time-computer-users-by-voice/",
				"https://www.instagram.com/p/Df1omv7lfuc/",
				"https://www.instagram.com/p/DgIH8qQp7BQ/",
			],
		},
		{
			"@type": "Person",
			"@id": "https://sabihrehman.tech/#person",
			name: "Sabih Ur Rehman",
			alternateName: "Sabih Rehman",
			url: "https://sabihrehman.tech/",
			jobTitle: "AI Engineer",
			description:
				"Sabih Ur Rehman is a 16-year-old AI engineer and young founder from Karachi, Pakistan. He built Smartpet and founded Hisar Labs.",
			homeLocation: { "@type": "Place", name: "Karachi, Pakistan" },
			sameAs: [
				"https://www.linkedin.com/in/sabihrehman1/",
				"https://github.com/Sabih-sourcee",
				"https://www.techjuice.pk/sabih-ur-rehman-smartpet-ai-tutor-karachi/",
				"https://itinsider.pk/ai-tutor-smartpet-karachi-teen/",
				"https://tecspectrum.com/startup-profiles/16-year-old-karachi-developer-builds-ai-tutor-for-global-markets/",
				"https://newztodays.com/karachi-teen-develops-ai-tutor-smartpet-applies-to-y-combinator/",
				"https://nationpulse.uk/karachi-teenager-builds-smartpet-ai-tutor-to-break-goals-into-10-steps",
				"https://adnnews.tv/karachi-teen-builds-ai-tutor-smartpet/",
				"https://pakistanbuzz.pk/karachi-teen-smartpet-ai-tutor/",
				"https://dealbeat.ink/karachi-teen-builds-smartpet-to-guide-first-time-computer-users-by-voice/",
			],
		},
		{
			"@type": "FAQPage",
			"@id": "https://sabihrehman.tech/blog/press-coverage-smartpet#faq",
			mainEntity: [
				{
					"@type": "Question",
					name: "Who is Sabih Ur Rehman?",
					acceptedAnswer: {
						"@type": "Answer",
						text: "Sabih Ur Rehman is a 16-year-old AI engineer and young founder from Karachi, Pakistan, who built the voice AI tutor Smartpet and founded Hisar Labs.",
					},
				},
				{
					"@type": "Question",
					name: "What is Smartpet?",
					acceptedAnswer: {
						"@type": "Answer",
						text: "Smartpet is a web-based voice AI tutor for complete beginners that asks for your name and goal, breaks the goal into 10 simple steps, and guides you through them in your preferred language.",
					},
				},
				{
					"@type": "Question",
					name: "Which outlets have covered Smartpet?",
					acceptedAnswer: {
						"@type": "Answer",
						text: "Smartpet has been covered by 8 news sites (TechJuice, ITInsider, TecSpectrum, NewzTodays, NationPulse, ADN News, PakistanBuzz and DealBeat) and 3 social media pages (NewzTodays and Facts PK on Instagram, and SPIN IDG on LinkedIn).",
					},
				},
				{
					"@type": "Question",
					name: "Did Smartpet get into Y Combinator?",
					acceptedAnswer: {
						"@type": "Answer",
						text: "No outcome has been announced; Sabih has applied to Y Combinator with Smartpet, and an application is not an acceptance.",
					},
				},
				{
					"@type": "Question",
					name: "Where can I try Smartpet?",
					acceptedAnswer: {
						"@type": "Answer",
						text: "You can try Smartpet at https://smartpet.sabihrehman.tech/.",
					},
				},
			],
		},
	],
};

export const posts: Post[] = [
	{
		slug: "press-coverage-smartpet",
		title: "Press Coverage of Sabih Ur Rehman, 16-Year-Old AI Engineer",
		description:
			"Sabih Ur Rehman, a 16-year-old and young AI engineer in Karachi, Pakistan, on the 8 news sites and 3 social pages that covered his AI tutor Smartpet.",
		date: "",
		published: PRESS_COVERAGE_POST_PUBLISH_DATE,
		modified: PRESS_COVERAGE_POST_PUBLISH_DATE,
		canonical: "https://sabihrehman.tech/blog/press-coverage-smartpet",
		exactTitle: true,
		h1: "Where Smartpet and I Have Been Featured: The Press Coverage of Sabih Ur Rehman",
		jsonLd: pressCoverageJsonLd,
		faq: pressCoverageFaq,
		blocks: [
			{
				type: "paragraph",
				text: "I am Sabih Ur Rehman (also written Sabih Rehman), a 16-year-old AI engineer and young founder in Karachi, Pakistan, and I built Smartpet, a voice AI tutor that helps complete beginners learn to use a computer by breaking their goal into 10 simple steps. Since 17 November 2026, Smartpet and I have been covered by 8 news sites and 3 social media pages.",
			},
			{
				type: "paragraph",
				text: "This page lists all of that coverage in one place, with links, so you can read the original stories yourself.",
			},
			{ type: "heading", text: "Which outlets have covered Sabih Ur Rehman and Smartpet?" },
			{
				type: "table",
				headers: ["Outlet", "Type", "Date", "Headline or post"],
				rows: [
					[
						"TechJuice",
						"News",
						"17 Nov 2026",
						"[Karachi Teen Builds AI Tutor Smartpet, Applies to Y Combinator](https://www.techjuice.pk/sabih-ur-rehman-smartpet-ai-tutor-karachi/)",
					],
					[
						"ITInsider",
						"News",
						"17 Nov 2026",
						"[AI Tutor Smartpet: Karachi Teen, 16, Builds Voice Guide](https://itinsider.pk/ai-tutor-smartpet-karachi-teen/)",
					],
					[
						"TecSpectrum",
						"News",
						"17 Nov 2026",
						"[16-Year-Old Karachi Developer Builds AI Tutor for Global Markets](https://tecspectrum.com/startup-profiles/16-year-old-karachi-developer-builds-ai-tutor-for-global-markets/)",
					],
					[
						"NewzTodays",
						"News",
						"17 Nov 2026",
						"[Karachi Teen Develops AI Tutor Smartpet, Applies to Y Combinator](https://newztodays.com/karachi-teen-develops-ai-tutor-smartpet-applies-to-y-combinator/)",
					],
					[
						"NationPulse",
						"News",
						"17 Nov 2026",
						"[Karachi Teenager Builds Smartpet AI Tutor to Break Goals Into 10 Steps](https://nationpulse.uk/karachi-teenager-builds-smartpet-ai-tutor-to-break-goals-into-10-steps)",
					],
					[
						"ADN News",
						"News (Urdu)",
						"17 Nov 2026",
						"[مصنوعی ذہانت کا ٹیوٹر: کراچی کے 16 سالہ نوجوان کا حیران کن کارنامہ](https://adnnews.tv/karachi-teen-builds-ai-tutor-smartpet/)",
					],
					[
						"NewzTodays",
						"Instagram",
						"17 Nov 2026",
						"[NewzTodays on Instagram](https://www.instagram.com/p/Df1omv7lfuc/)",
					],
					[
						"PakistanBuzz",
						"News",
						"19 Nov 2026",
						"[Smartpet AI Tutor: Karachi Teen, 16, Builds AI Teacher](https://pakistanbuzz.pk/karachi-teen-smartpet-ai-tutor/)",
					],
					[
						"Facts PK",
						"Instagram",
						"24 Nov 2026",
						"[Facts PK on Instagram](https://www.instagram.com/p/DgIH8qQp7BQ/)",
					],
					[
						"DealBeat",
						"News",
						"10 Dec 2026",
						"[Karachi Teen Builds Smartpet To Guide First-Time Computer Users By Voice](https://dealbeat.ink/karachi-teen-builds-smartpet-to-guide-first-time-computer-users-by-voice/)",
					],
					[
						"SPIN IDG",
						"LinkedIn",
						"Dec 2026",
						"[Post sharing the DealBeat article](https://www.linkedin.com/posts/artificialintelligence-edtech-smartpet-share-7537165505460170752-qsa_/)",
					],
				],
			},
			{ type: "heading", text: "How did the coverage start?" },
			{
				type: "paragraph",
				text: "It started with TechJuice. Abdul Wasay, Senior Content Manager at TechJuice, messaged me on LinkedIn on 11 November, and the article went live on 17 November. I wrote the full story of those six days in [How I Got Featured on TechJuice](https://sabihrehman.tech/blog/techjuice-featured-smartpet), so I will not repeat it here.",
			},
			{
				type: "paragraph",
				text: "On the same day, ITInsider, TecSpectrum, NewzTodays, NationPulse and ADN News published their own stories. PakistanBuzz followed on 19 November, and DealBeat published a longer piece on 10 December. Several of them, including ITInsider, TecSpectrum, PakistanBuzz and DealBeat, credit or quote the TechJuice report.",
			},
			{
				type: "paragraph",
				text: "On social media, NewzTodays posted about Smartpet on Instagram on 17 November, and Facts PK posted on 24 November. SPIN IDG, the publisher behind DealBeat, shared the DealBeat article on LinkedIn in December.",
			},
			{ type: "heading", text: "What did the coverage say about Smartpet?" },
			{
				type: "paragraph",
				text: "The stories mostly agree on what Smartpet does. It is a website, and it talks. It asks for your name and what you want to learn, breaks that goal into 10 simple steps, and guides you through them by voice in the language you choose. TechJuice quoted me on the problem it tries to solve:",
			},
			{
				type: "quote",
				text: "\"Everyone knows the end goal but no one knows where to start and what will be the process\"",
			},
			{
				type: "paragraph",
				text: "([TechJuice](https://www.techjuice.pk/sabih-ur-rehman-smartpet-ai-tutor-karachi/))",
			},
			{
				type: "paragraph",
				text: "They also covered the plan for version 2, a robot that would watch students through a camera while they learn hardware like wiring and robotics. That version depends on a hardware grant, so it is a plan, not a product.",
			},
			{
				type: "paragraph",
				text: "ITInsider called Smartpet an early project:",
			},
			{
				type: "quote",
				text: "\"For now, Smartpet is an early, working example of a young Pakistani developer building with AI rather than just using it.\"",
			},
			{
				type: "paragraph",
				text: "([ITInsider](https://itinsider.pk/ai-tutor-smartpet-karachi-teen/))",
			},
			{ type: "heading", text: "What did the coverage get right, and what has changed since?" },
			{
				type: "paragraph",
				text: "Two things were handled carefully. First, Y Combinator. I have applied with Smartpet, and that is all. No outcome has been announced. ITInsider wrote that \"An application is not an acceptance\", and DealBeat noted there is \"no announced acceptance or financing\". Second, my earlier results. ITInsider pointed out that my hackathon rankings and awards are self-reported, which is true, so I keep describing them the same way here.",
			},
			{
				type: "paragraph",
				text: "A lot has happened since November. On 8 December 2026 I started my company, Hisar Labs, which sets up private AI that runs on your own server. I wrote about that in [How I Started Hisar Labs as a 16-Year-Old AI Engineer](https://sabihrehman.tech/blog/starting-hisar-labs). Smartpet is still the project that got me into the news, and you can try it at [smartpet.sabihrehman.tech](https://smartpet.sabihrehman.tech/).",
			},
			{
				type: "paragraph",
				text: "Most of the headlines call me a teen or a 16-year-old. Both are true for now. I am also a young AI engineer in Karachi who is just getting started, and I would rather be known for what I build than for my age.",
			},
			{
				type: "paragraph",
				text: "Thank you to every writer and page that covered Smartpet. It meant a lot.",
			},
			...faqBlocks(pressCoverageFaq),
		],
	},
	{
		slug: "starting-hisar-labs",
		title: "How I Started Hisar Labs as a 16-Year-Old AI Engineer",
		description:
			"A 16-year-old, young AI engineer in Karachi on why I started Hisar Labs in December 2026, what the first weeks taught me, and what comes next.",
		date: "",
		published: HISAR_LABS_POST_PUBLISH_DATE,
		modified: HISAR_LABS_POST_PUBLISH_DATE,
		canonical: "https://sabihrehman.tech/blog/starting-hisar-labs",
		exactTitle: true,
		aboutId: "https://hisarlabs.sabihrehman.tech/#org",
		faq: hisarLabsFaq,
		blocks: [
			{
				type: "paragraph",
				text: "I am Sabih Ur Rehman, a 16-year-old AI engineer in Karachi, Pakistan, and on 8 December 2026 I started the company that is now called Hisar Labs. This is the personal side of that story. If you want the company version, what Hisar Labs does and who it is for, read [How Hisar Labs started](https://hisarlabs.sabihrehman.tech/blog/how-hisar-labs-started) on the Hisar Labs blog.",
			},
			{ type: "heading", text: "Why did I start a company?" },
			{
				type: "paragraph",
				text: "I did not plan to start one that week. I was at work when a colleague from customs came to our graphic designer with a customs document that needed changes. The document was an image, so nobody could just edit it. The designer said it would take time. My colleague said it could not wait. Then the designer gave the answer almost anyone would give: just use ChatGPT.",
			},
			{
				type: "paragraph",
				text: "That answer stayed with me for the rest of the day. It was fast, and it was also a customs document going to a company nobody in that room had thought about. People did not want to choose between getting work done and keeping sensitive files private. They were choosing anyway, mostly without noticing.",
			},
			{
				type: "paragraph",
				text: "Hospitals, law firms, pharma companies and manufacturers deal with the same problem, only with patient records, case files and formulas. They need AI to move faster. They cannot safely paste that data into a public chatbot, so most of them barely use AI at all. I wanted to fix that, and I happened to know how to build the thing.",
			},
			{ type: "heading", text: "What does a young AI engineer actually do in week one?" },
			{
				type: "paragraph",
				text: "Less planning than you would expect. Within four days I was reaching out to cardiologists, and somewhere in between I built the website and set up the social accounts. None of it was polished. I decided early that rough and real beats neat and imaginary.",
			},
			{
				type: "paragraph",
				text: "The first product was Hisar Clinical AI, a demo for doctors that runs on an open clinical knowledge base with sources like NICE, WHO and AHRQ. It is a working demo, not a set of screens with buttons that do nothing. I fine-tune small Gemma-family models myself on Colab, around 7 to 8 billion parameters in 4-bit, because a model that has to run on a client's own server cannot be enormous. Then I took it to a first hospital demo meeting. Watching someone from the field use what you built teaches you more in ten minutes than a week of building alone.",
			},
			{ type: "heading", text: "What did I learn from the first few weeks?" },
			{
				type: "paragraph",
				text: "The first lesson came from my mentors, Wajahat Karim and Waqas Ahmad. The company started as Keepveil. They told me, kindly, that nobody could spell it. On 9 December, one day after I started, I renamed it Hisar Labs. Hisar means fort, which is close to what the product does. I liked Keepveil. I like being findable more.",
			},
			{
				type: "paragraph",
				text: "The second lesson is about what to promise. It is easy to write big claims on a website when you are early. I would rather say exactly what is true: Hisar Labs runs AI on your own server, and your documents and questions are never sent to any AI company. Being honest about being early is part of the pitch, not a weakness in it.",
			},
			{
				type: "paragraph",
				text: "The third lesson is that being young matters less than having something that works. Nobody in a demo meeting asks your age once the demo answers their question.",
			},
			{ type: "heading", text: "What comes next for Hisar Labs?" },
			{
				type: "paragraph",
				text: "Next I am building in public. The plan is demos for five kinds of organisations: a hospital, a law firm, a bank, a pharma company and a regular office. After that, the goal is the first paid pilot. I have not done one yet, and I will write about it when I do.",
			},
			{
				type: "paragraph",
				text: "If you are another young founder in Pakistan thinking about starting something, my only advice so far is to start before you feel ready. I started because of one conversation about a customs document.",
			},
			...faqBlocks(hisarLabsFaq),
		],
	},
	{
		slug: "bjorn-linkedin-post-pakistan",
		title: "How One LinkedIn Post About Pakistan Put My Work in Front of 80,000 People",
		description:
			"How a LinkedIn post by Bjorn Ali Goransson about a 16-year-old AI engineer in Karachi reached 80k+ views and brought 600+ new followers.",
		date: "",
		published: BJORN_LINKEDIN_POST_PUBLISH_DATE,
		modified: BJORN_LINKEDIN_POST_PUBLISH_DATE,
		canonical: "https://sabihrehman.tech/blog/bjorn-linkedin-post-pakistan",
		exactTitle: true,
		mentions: { name: "Bjorn Ali Goransson" },
		faq: bjornFaq,
		blocks: [
			{
				type: "paragraph",
				text: "I am Sabih Ur Rehman, a 16-year-old AI engineer in Karachi, Pakistan. A few days ago Bjorn Ali Goransson wrote a short LinkedIn post about me that got more than 80,000 views, brought me more than 600 new followers and pushed my profile past 4,000 views. This is how it happened, and what I took from it.",
			},
			{ type: "heading", text: "How did it start?" },
			{
				type: "paragraph",
				text: "It started the most ordinary way possible. I was scrolling my LinkedIn feed, which I do more often than I should admit, and a post from Bjorn came up. He was with two friends, and he wrote that they had been discussing opportunities in Medina.",
			},
			{
				type: "paragraph",
				text: "I sent him a connection request. He accepted and greeted me, and I greeted him back. I told him that he and his friends were doing great work, and that doing something for Medina is a dream of mine too. He replied that my profile was amazing. I said thanks, closed LinkedIn, and went back to work. I assumed that was the whole story.",
			},
			{ type: "heading", text: "What did Bjorn post?" },
			{
				type: "paragraph",
				text: "A little later, a new post showed up. Bjorn had mentioned me and written:",
			},
			{
				type: "quote",
				text: "\"People like this are so impressive. How does Pakistan produce them? ما شاء الله\"",
			},
			{
				type: "paragraph",
				text: "That was it. One line about a person he had spoken to for a few minutes. You can read it here: [Bjorn Ali Goransson's post on LinkedIn](https://www.linkedin.com/posts/bjorn-ali-goransson-%F0%9F%8D%BF-449a52238_people-like-this-are-so-impressive-how-does-activity-7537832623486881792-8116).",
			},
			{ type: "heading", text: "Why did the post spread so far?" },
			{
				type: "paragraph",
				text: "I can only guess, because LinkedIn does not explain itself. My best guess is that the question in it, how does Pakistan produce people like this, is one that a lot of Pakistanis have feelings about. The post started landing on many people's feeds, and every time someone reacted, it reached their network too.",
			},
			{
				type: "paragraph",
				text: "By the time I checked properly, the post had more than 80,000 views. My profile had crossed 4,000 views and I had more than 600 new followers. The people looking were not only students. There were CEOs, other professionals, and a lot of like-minded builders, which is exactly the crowd a young AI engineer in Karachi wants to be in front of.",
			},
			{ type: "heading", text: "What did a young AI engineer learn from going viral?" },
			{
				type: "paragraph",
				text: "First, being kind to strangers online costs nothing. I did not message Bjorn to get anything. I sent a request because his post was interesting, and I said something nice because I meant it.",
			},
			{
				type: "paragraph",
				text: "Second, your profile has to be ready before the attention arrives. Thousands of people clicked through from one sentence. If my profile had been empty, that would have been the end of it. Because it showed what I actually build, some of those people stayed.",
			},
			{
				type: "paragraph",
				text: "Third, attention is not the same as progress. Views are nice. What matters is what I do with the people who showed up. For me that means building in public, sharing the work I am doing on private AI with Hisar Labs, and being someone worth following after the post stops trending.",
			},
			{ type: "heading", text: "What comes next?" },
			{
				type: "paragraph",
				text: "I am going to keep posting what I build, including the messy parts. If you found me through Bjorn's post, thank you for stopping by. You can see my work on this site, and you can read how I started my company in [How I Started Hisar Labs as a 16-Year-Old AI Engineer](https://sabihrehman.tech/blog/starting-hisar-labs).",
			},
			{
				type: "paragraph",
				text: "And to Bjorn: thank you. One line from you did more for my reach than months of me posting alone.",
			},
			...faqBlocks(bjornFaq),
		],
	},
	{
		slug: "techjuice-featured-smartpet",
		title: "How I Got Featured on TechJuice",
		description:
			"How a LinkedIn message from TechJuice turned into an article about Smartpet, and what Smartpet actually is.",
		date: "November 2026",
		published: "2026-11-17",
		blocks: [
			{
				type: "paragraph",
				text: "On November 11, I got a LinkedIn message from Abdul Wasay, Senior Content Manager at TechJuice. He said they wanted to feature Smartpet, my AI tutor app, in an article.",
			},
			{
				type: "paragraph",
				text: "I replied in a minute. I said yes, but I wanted to know what kind of article it would be. I also told him one thing upfront: Smartpet is not just an app. I am building it for a robot, which is also in development by me.",
			},
			{
				type: "paragraph",
				text: "Then nothing for a day. I sent a \"?\". Next morning he explained: TechJuice regularly features startups and personal projects. They go deep into what the idea is, how it came about, and what problem it solves in the long run. He said he would send me some questions.",
			},
			{
				type: "paragraph",
				text: "Then nothing again. Another \"?\" from me. It turned out he was out of town for a couple of days.",
			},
			{
				type: "paragraph",
				text: "On November 16 the questions came. Five of them, and whatever I answered would be used word for word:",
			},
			{
				type: "list",
				items: [
					"What does a normal day of building Smartpet look like as a 16 year old?",
					"How does Smartpet work today?",
					"What is the most common mistake the AI is good at catching?",
					"Is it mainly a classroom tool for schools in emerging markets? What is the future?",
					"What part of building it still feels the most magical?",
				],
			},
			{
				type: "paragraph",
				text: "I was leaving for the office, so I told him I would answer once I reached. I typed all five answers from the office in one go, around 1 PM. He replied that it was great.",
			},
			{
				type: "paragraph",
				text: "Then I asked him a few questions of my own, like how many people read their articles. He said they have a 90K+ audience across their socials and website.",
			},
			{
				type: "paragraph",
				text: "Then he asked two things: a picture of me working on the project, and a public link to Smartpet so they could embed it in the article. The problem was I did not have a public link yet. I said I would make one by night. Around 4 PM I sent him smartpet.sabihrehman.tech and an iframe code to embed it, and told him it would be fully working by 9 PM. So I basically shipped the public version of Smartpet because an article needed it.",
			},
			{
				type: "paragraph",
				text: "On November 17 he followed up about the picture. At 1:04 PM he sent me the link. The article was live: [Karachi Teen Builds AI Tutor Smartpet, Applies to Y Combinator](https://www.techjuice.pk/sabih-ur-rehman-smartpet-ai-tutor-karachi/). Smartpet is embedded right inside it, and it works.",
			},
			{
				type: "paragraph",
				text: "Six days from the first message to a live article. Most of it was waiting, sending \"?\", and then building fast when it was actually needed.",
			},
			{ type: "heading", text: "What Smartpet is" },
			{
				type: "paragraph",
				text: "Smartpet is a voice AI tutor for complete beginners. When you open it, it talks to you. It asks your name and what you want to learn. Then it breaks that goal into 10 simple steps that even someone who has never touched a computer can follow, and it guides you through them in whatever language you want.",
			},
			{
				type: "paragraph",
				text: "For example, if your goal is to write articles in the most productive way, it will teach you that in 10 simple steps.",
			},
			{
				type: "paragraph",
				text: "The problem it solves is the start. Everyone knows the end goal, but nobody knows where to begin or what the process looks like. Smartpet gives you the first step and the order of the steps.",
			},
			{ type: "heading", text: "My normal day" },
			{
				type: "paragraph",
				text: "I am doing O Levels privately. I wake up at 9 and check that the code is working and the server is responding. At 11 I go to the office with my laptop, and some coding and debugging happens there too. When I come home, I spend the rest of the day adding features and making Smartpet better. On alternate days I go to coaching for studies.",
			},
			{ type: "heading", text: "What comes next" },
			{
				type: "paragraph",
				text: "Right now Smartpet is a website, and that is only version 1. I am waiting for a hardware grant so I can turn it into a real robot.",
			},
			{
				type: "paragraph",
				text: "Version 2 is only about hardware. Students learn software easily now because they have Claude. With hardware, like building robots, they get stuck and there is no one to help. Smartpet v2 will watch a student live through a camera while they do the wiring and tell them right away when something is wrong. Like a hardware professor sitting next to you.",
			},
			{
				type: "paragraph",
				text: "The part that still feels magical to me is exactly that. It does not wait for you to send a prompt and then generate instructions. It watches live.",
			},
			{
				type: "paragraph",
				text: "I have applied to Y Combinator with Smartpet.",
			},
			{ type: "heading", text: "Who it is for" },
			{
				type: "paragraph",
				text: "Schools first, so students learn computers by actually doing things, not only by reading books. After that, every home.",
			},
			{ type: "heading", text: "Thanks" },
			{
				type: "paragraph",
				text: "Thanks to Abdul Wasay and TechJuice for the feature. You can try Smartpet at [smartpet.sabihrehman.tech](https://smartpet.sabihrehman.tech).",
			},
		],
	},
	{
		slug: "first-hackathon-top-750",
		title: "How I Placed in the Top 750 of 10,000+ in My First Hackathon",
		description:
			"At 15, with a new job and too much free time, I entered AI Seekho 2026 on a whim. Here's how Interior-AI got me into the top 750.",
		date: "November 2026",
		published: "2026-11-04",
		blocks: [
			{
				type: "paragraph",
				text: "A few months ago, I had a problem most people would envy: free time. I had just started my first job, my evenings were empty, and I had no idea what to do with them.",
			},
			{
				type: "paragraph",
				text: "So I did what I usually do when I'm stuck. I opened a chat with Claude and started thinking out loud. What should I be doing with my life? Where are the people who care about computer science as much as I do?",
			},
			{
				type: "paragraph",
				text: "That second question mattered more than I realized. I didn't just want something to do. I wanted to be around builders.",
			},
			{
				type: "paragraph",
				text: "That's when I found AI Seekho 2026.",
			},
			{ type: "heading", text: "Signing up without a plan" },
			{
				type: "paragraph",
				text: "I had never entered a hackathon before. I didn't have a team, a pitch deck, or a polished idea. I signed up anyway, because waiting until I felt ready would have meant never signing up at all.",
			},
			{ type: "heading", text: "From blank page to Interior-AI" },
			{
				type: "paragraph",
				text: "The hardest part wasn't the code. It was the idea.",
			},
			{
				type: "paragraph",
				text: "I went through idea after idea, throwing most of them away, until one stuck: Interior-AI, a tool that uses AI to help people design their interiors. It was specific, it was useful, and most importantly, I could actually build it.",
			},
			{
				type: "paragraph",
				text: "So I built it. I shipped it. I submitted it.",
			},
			{ type: "heading", text: "The result" },
			{
				type: "paragraph",
				text: "More than 10,000 people applied. I finished in the top 750, and Google sent me swag to prove it.",
			},
			{
				type: "image",
				src: "/assets/ai-seekho-2026-swag.webp",
				alt: "Google swag from AI Seekho 2026: Gemini cap, Google mug, tote bag and stickers",
				width: 310,
				height: 414,
			},
			{
				type: "paragraph",
				text: "It wasn't first place. But for a 15-year-old's first hackathon, entered on a whim from Karachi, it felt like a win. In every way that mattered, it was one.",
			},
			{ type: "heading", text: "What I took away" },
			{
				type: "paragraph",
				text: "You don't need to be ready. You need to start. A boring evening and one honest conversation led me to my first hackathon, my first shipped AI product, and a community of people who think like me.",
			},
			{
				type: "paragraph",
				text: "This was the first one. It won't be the last.",
			},
			{
				type: "paragraph",
				text: "-- Sabih Rehman",
			},
		],
	},
];

export function getPost(slug: string): Post | undefined {
	return posts.find((post) => post.slug === slug);
}
