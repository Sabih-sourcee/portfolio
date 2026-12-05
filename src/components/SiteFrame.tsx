import type { ReactNode } from "react";
import { PointerEffects } from "./PointerEffects";

/** Page shell. The pointer cell sits above the page background and under the column. */
export function SiteFrame({ children }: { children: ReactNode }) {
	return (
		<div className='relative z-0 bg-olive-100 dark:bg-olive-900 min-h-screen w-full flex justify-center py-10'>
			<PointerEffects />
			<div
				data-pointer-column
				className='relative z-[1] flex flex-col gap-6 items-center w-full max-w-xl bg-olive-100 px-4 m-0 dark:bg-olive-900'>
				{children}
			</div>
		</div>
	);
}
