import Link from "next/link";
import { Footer } from "@/components/Footer";
import { Header } from "@/components/Header";
import { JsonLd } from "@/components/JsonLd";
import { siteConfig } from "@/config/site";
import { buildMetadata } from "@/lib/metadata";
import { personId, personNode, websiteId } from "@/lib/schema";

const HIRE_TITLE = "Hire Sabih Ur Rehman | Young AI Engineer in Karachi, Pakistan";
const HIRE_DESCRIPTION =
	"Hire Sabih Ur Rehman, a 16-year-old AI engineer and young AI engineer in Karachi, Pakistan, for freelance and contract projects or full-time AI engineering. Karachi and remote.";
const HIRE_H1 =
	"Hire Sabih Ur Rehman, 16-Year-Old AI Engineer and Young AI Engineer in Karachi, Pakistan";

const faqs = [
	{
		question: "Is Sabih Ur Rehman available for hire?",
		answer:
			"Yes. I am available for freelance and contract projects, and for full-time AI engineering roles.",
	},
	{
		question: "Do you work remotely or only in Karachi?",
		answer: "Both. I am based in Karachi, Pakistan, and I work from Karachi and remotely.",
	},
	{
		question: "What AI work and fine-tuning do you do?",
		answer:
			"I build LLM apps, RAG chatbots, AI agents and CRM or WhatsApp automation. For Hisar Labs I fine-tune small Gemma-family models myself on Colab, around 7 to 8 billion parameters in 4-bit, so they can run on a client's own server.",
	},
	{
		question: "Do you work with hardware or embedded systems?",
		answer:
			"Some. For Smartpet I have worked on ESP32-S3 firmware and a KiCad PCB design, including the schematic and board files in the public repo. The robot version of Smartpet is still in development.",
	},
	{
		question: "How can I contact you for a project or a role?",
		answer:
			"Use the contact form at sabihrehman.tech/contact, or message me on LinkedIn at linkedin.com/in/sabihrehman1.",
	},
] as const;

export const metadata = buildMetadata({
	title: HIRE_TITLE,
	description: HIRE_DESCRIPTION,
	path: "/hire/",
});

function hireStructuredData() {
	return {
		"@context": "https://schema.org",
		"@graph": [
			{
				"@type": "WebPage",
				"@id": `${siteConfig.url}/hire/#webpage`,
				url: `${siteConfig.url}/hire/`,
				name: HIRE_H1,
				description: HIRE_DESCRIPTION,
				inLanguage: "en",
				about: { "@id": personId },
				isPartOf: { "@id": websiteId },
			},
			personNode(),
			{
				"@type": "FAQPage",
				"@id": `${siteConfig.url}/hire/#faq`,
				mainEntity: faqs.map((item) => ({
					"@type": "Question",
					name: item.question,
					acceptedAnswer: { "@type": "Answer", text: item.answer },
				})),
			},
		],
	};
}

export default function HirePage() {
	return (
		<div className='bg-olive-100 dark:bg-olive-900 min-h-screen w-full flex justify-center py-10'>
			<JsonLd data={hireStructuredData()} />
			<div className='flex flex-col gap-6 items-center w-full max-w-xl px-4 m-0'>
				<Header activePage='hire' />
				<div className='w-full flex flex-col gap-4 text-sm/6 text-olive-800 dark:text-olive-100'>
					<h1 className='font-medium text-xl leading-snug'>{HIRE_H1}</h1>
					<p>
						I am Sabih Ur Rehman, a 16-year-old AI engineer and young AI engineer in Karachi, Pakistan. I am
						available for freelance and contract projects, and for full-time AI engineering roles. I work
						from Karachi and remotely.
					</p>
					<p>
						If you want someone who builds working AI products and tells you plainly what works and what
						does not, send me a message through the{" "}
						<Link href='/contact/' className='link'>
							contact form
						</Link>
						.
					</p>

					<h2 className='font-medium text-base mt-2'>What I build</h2>
					<ul className='list-disc pl-5 marker:text-olive-500 flex flex-col gap-2'>
						<li>LLM apps, RAG chatbots and AI agents, mostly with the Gemini API.</li>
						<li>CRM, WhatsApp commerce and lead qualification automation.</li>
						<li>
							Private AI with Hisar Labs, the company I founded. Runs on your own server. Your documents
							and questions are never sent to any AI company. For this I fine-tune small Gemma-family
							models myself on Colab.
						</li>
						<li>Full-stack web apps with React, Next.js, TypeScript, Node.js and Supabase.</li>
						<li>
							Hardware for Smartpet: ESP32-S3 firmware and a KiCad PCB design. The robot version of
							Smartpet is still in development.
						</li>
					</ul>
					<p>
						I am early in my career and I am honest about that. I learn fast, I ship, and I say so when
						something is outside what I have done.
					</p>

					<h2 className='font-medium text-base mt-2'>Selected work</h2>
					<ul className='list-disc pl-5 marker:text-olive-500 flex flex-col gap-2'>
						<li>
							Smartpet: a voice-guided AI tutor that breaks a learning goal into 10 simple steps. It was
							covered by TechJuice, ITInsider, TecSpectrum and PakistanBuzz.{" "}
							<a
								href='https://smartpet.sabihrehman.tech/'
								className='link'
								target='_blank'
								rel='noopener noreferrer'>
								Try Smartpet
							</a>{" "}
							or see the{" "}
							<a
								href='https://github.com/Sabih-sourcee/smart-pet'
								className='link'
								target='_blank'
								rel='noopener noreferrer'>
								hardware files on GitHub
							</a>
							.
						</li>
						<li>
							Hisar Labs: private AI for organisations. The first product, Hisar Clinical AI, is a working
							demo for doctors built on small Gemma-family models I fine-tuned.{" "}
							<a
								href='https://hisarlabs.sabihrehman.tech/'
								className='link'
								target='_blank'
								rel='noopener noreferrer'>
								Visit Hisar Labs
							</a>{" "}
							or read{" "}
							<Link href='/blog/starting-hisar-labs/' className='link'>
								how I started it
							</Link>
							.
						</li>
						<li>
							Interior AI: an AI interior and fashion design app built for the GDG AI Seekho 2026
							hackathon. Top 750 out of 10,000+ participants.
						</li>
						<li>The VC Brain: built at the HackNation hackathon with Next.js and React.</li>
						<li>
							SimpleCRM: a voice and chat CRM for sales teams. Top 10 out of 1,100 applications, and
							pitched at NASTP at age 15.
						</li>
						<li>
							Bawany Enterprises and Bawany Mobile: a full React rebuild of the Bawany Enterprises
							website, and bawanymobile.com, which I built, launched and deployed.
						</li>
					</ul>

					<h2 className='font-medium text-base mt-2'>FAQ</h2>
					<div className='flex flex-col gap-4'>
						{faqs.map((item) => (
							<div key={item.question}>
								<h3 className='font-semibold'>{item.question}</h3>
								<p>{item.answer}</p>
							</div>
						))}
					</div>
				</div>
				<Footer />
			</div>
		</div>
	);
}
