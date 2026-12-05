import Link from "next/link";
import { ContactForm } from "@/components/ContactForm";
import { Footer } from "@/components/Footer";
import { Header } from "@/components/Header";
import { SiteFrame } from "@/components/SiteFrame";
import { siteConfig } from "@/config/site";
import { buildMetadata } from "@/lib/metadata";

export const metadata = buildMetadata({
	title: `Contact | ${siteConfig.author.name}`,
	description: "Open to opportunities. Contact Sabih Ur Rehman, an AI Engineer at a company.",
	path: "/contact/",
});

export default function ContactPage() {
	return (
		<SiteFrame>
				<Header activePage='contact' />
				<div className='w-full flex flex-col gap-4 text-olive-800 dark:text-olive-100'>
					<h1 className='font-medium text-xl'>Let&apos;s build something</h1>
					<p className='text-sm/6'>Open to opportunities. AI Engineer at a company.</p>
					<ContactForm />
					<p className='text-sm'>
						<Link href='/' className='link'>
							Home
						</Link>
					</p>
				</div>
				<Footer />
		</SiteFrame>
	);
}
