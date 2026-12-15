import { siteConfig } from "@/config/site";

export function Footer() {
	return (
		<div className='flex flex-col gap-3 items-center justify-center w-full text-center'>
			<p className='text-sm text-olive-500 dark:text-olive-400'>
				Template by{" "}
				<a
					href='https://www.designerdada.com'
					target='_blank'
					rel='noopener noreferrer'
					className='link'>
					designerdada
				</a>
			</p>
			<p className='text-sm text-olive-500 dark:text-olive-400'>
				© {new Date().getFullYear()} Sabih Ur Rehman. All rights reserved.
			</p>
			<p className='text-sm text-olive-500 dark:text-olive-400 flex gap-4 justify-center'>
				<a
					href={siteConfig.social.github}
					target='_blank'
					rel='noopener noreferrer'
					className='link'>
					GitHub
				</a>
				<a
					href={siteConfig.social.linkedin}
					target='_blank'
					rel='noopener noreferrer'
					className='link'>
					LinkedIn
				</a>
			</p>
		</div>
	);
}
