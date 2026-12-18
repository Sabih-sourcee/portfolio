import { siteConfig } from "@/config/site";

export const personId = `${siteConfig.url}/#person`;
export const websiteId = `${siteConfig.url}/#website`;

/**
 * Portrait served from the static export at /assets/sabih.webp.
 * Change this only if that file is absent from the build output.
 */
export const personImage = `${siteConfig.url}/assets/sabih.webp`;

export const personDescription =
	"Sabih Ur Rehman is a 16-year-old AI engineer and young founder from Karachi, Pakistan. He founded Hisar Labs, which sets up private AI on your own servers. He is available for freelance and contract projects and full-time AI engineering roles, in Karachi and remotely.";

export const personKnowsAbout = [
	"AI engineering",
	"Large language models",
	"Gemini API",
	"LLM API integration",
	"RAG chatbots",
	"AI agents",
	"Prompt engineering",
	"Fine-tuning Gemma-family models",
	"Private AI on your own server",
	"CRM and WhatsApp automation",
	"React",
	"Next.js",
	"TypeScript",
	"Node.js",
	"Supabase",
	"ESP32-S3 firmware",
	"KiCad PCB design",
];

const offerAreaServed = [
	{ "@type": "Place", name: "Karachi, Pakistan" },
	{ "@type": "Place", name: "Remote" },
];

export function personMakesOffer() {
	return [
		{
			"@type": "Offer",
			itemOffered: {
				"@type": "Service",
				name: "Freelance and contract AI engineering projects",
				serviceType: "AI engineering",
				provider: { "@id": personId },
				areaServed: offerAreaServed,
			},
		},
		{
			"@type": "Offer",
			itemOffered: {
				"@type": "Service",
				name: "Full-time AI engineering",
				serviceType: "AI engineering",
				provider: { "@id": personId },
				areaServed: offerAreaServed,
			},
		},
	];
}

export function personNode() {
	return {
		"@type": "Person",
		"@id": personId,
		name: "Sabih Ur Rehman",
		alternateName: ["Sabih Rehman"],
		url: `${siteConfig.url}/`,
		image: personImage,
		jobTitle: "AI Engineer",
		description: personDescription,
		founder: {
			"@type": "Organization",
			name: "Hisar Labs",
			alternateName: "HisarLabs",
			url: "https://hisarlabs.sabihrehman.tech/",
		},
		homeLocation: {
			"@type": "Place",
			name: "Karachi, Pakistan",
		},
		address: {
			"@type": "PostalAddress",
			addressLocality: "Karachi",
			addressCountry: "PK",
		},
		knowsAbout: personKnowsAbout,
		makesOffer: personMakesOffer(),
		sameAs: [
			"https://www.linkedin.com/in/sabihrehman1/",
			"https://github.com/Sabih-sourcee/",
			"https://www.techjuice.pk/sabih-ur-rehman-smartpet-ai-tutor-karachi/",
			"https://itinsider.pk/ai-tutor-smartpet-karachi-teen/",
			"https://tecspectrum.com/startup-profiles/16-year-old-karachi-developer-builds-ai-tutor-for-global-markets/",
			"https://pakistanbuzz.pk/karachi-teen-smartpet-ai-tutor/",
		],
	};
}

export function siteStructuredData() {
	return {
		"@context": "https://schema.org",
		"@graph": [
			{
				"@type": "WebSite",
				"@id": websiteId,
				url: siteConfig.url,
				name: "Sabih Ur Rehman",
				inLanguage: "en",
				publisher: { "@id": personId },
			},
			personNode(),
		],
	};
}
