import { siteConfig } from "@/config/site";

export const personId = `${siteConfig.url}/#person`;
export const websiteId = `${siteConfig.url}/#website`;

/**
 * Portrait served from the static export at /assets/sabih.webp.
 * Change this only if that file is absent from the build output.
 */
export const personImage = `${siteConfig.url}/assets/sabih.webp`;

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
			{
				"@type": "Person",
				"@id": personId,
				name: "Sabih Ur Rehman",
				alternateName: ["Sabih Rehman"],
				url: `${siteConfig.url}/`,
				image: personImage,
				jobTitle: "AI Engineer",
				description:
					"Sabih Ur Rehman is a 16-year-old AI engineer and young founder from Karachi, Pakistan. He founded Hisar Labs, which sets up private AI on your own servers.",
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
				sameAs: [
					"https://www.linkedin.com/in/sabihrehman1/",
					"https://github.com/Sabih-sourcee/",
					"https://www.techjuice.pk/sabih-ur-rehman-smartpet-ai-tutor-karachi/",
					"https://itinsider.pk/ai-tutor-smartpet-karachi-teen/",
					"https://tecspectrum.com/startup-profiles/16-year-old-karachi-developer-builds-ai-tutor-for-global-markets/",
					"https://pakistanbuzz.pk/karachi-teen-smartpet-ai-tutor/",
				],
			},
		],
	};
}
