import { press } from "@/data/press";

export function PressSection() {
	return (
		<div className='flex flex-col gap-3 items-start relative shrink-0 w-full' id='press'>
			<p className='text-olive-400 dark:text-olive-600 text-sm mb-3 uppercase font-mono'>Press</p>
			<ul className='flex flex-col gap-3 w-full list-disc pl-5 marker:text-olive-500'>
				{press.map((item) => (
					<li key={item.id} className='text-sm text-olive-800 dark:text-olive-100'>
						<a
							href={item.url}
							target='_blank'
							rel='noopener noreferrer'
							className='font-semibold hover:underline underline-offset-4'>
							{item.headline}
						</a>
					</li>
				))}
			</ul>
		</div>
	);
}
