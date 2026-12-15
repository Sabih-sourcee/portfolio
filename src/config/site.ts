/**
 * Site Configuration
 *
 * Adapted from the designerdada.com template. Personal fields are Sabih's.
 */

export const siteConfig = {
	name: "sabihrehman.tech",
	title: "Sabih Ur Rehman | 16-Year-Old AI Engineer & Young AI Founder in Karachi, Pakistan",
	description:
		"16-year-old AI engineer and young founder from Karachi, Pakistan. Sabih Ur Rehman builds AI products, founded Hisar Labs (private AI), and was featured by TechJuice for Smartpet.",
	url: "https://sabihrehman.tech",
	locale: "en-US",

	author: {
		name: "Sabih Ur Rehman",
		handle: "@Sabih-sourcee",
		jobTitle: "AI Engineer at a company",
		bio: "I'm Sabih Ur Rehman, an AI Engineer at a company in Karachi. I build interactive products with LLMs, automation, and precise frontend craft.",
	},

	social: {
		github: "https://github.com/Sabih-sourcee/",
		githubProfile: "https://github.com/Sabih-sourcee/",
		githubCard: "https://githubfc.com/Sabih-sourcee",
		linkedin: "https://www.linkedin.com/in/sabihrehman1/",
	},

	images: {
		profile: "/assets/sabih.webp",
	},
};

export function getCanonicalUrl(path: string = ""): string {
	const cleanPath = path.startsWith("/") ? path : `/${path}`;
	return `${siteConfig.url}${cleanPath === "/" ? "" : cleanPath}`;
}
