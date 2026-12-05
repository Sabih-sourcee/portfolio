import type { CSSProperties } from "react";

const DOTS = [
	{ color: "#E9573F", depth: 4 },
	{ color: "#F0BF2E", depth: 7 },
	{ color: "#4E964E", depth: 10 },
];

/** The three coloured dots used to separate page sections. */
export function ColorDots({ className = "py-2" }: { className?: string }) {
	return (
		<div className={`flex gap-2 items-center justify-center w-full ${className}`}>
			{DOTS.map((dot) => (
				<div
					key={dot.color}
					className='pointer-parallax relative shrink-0 size-2'
					style={{ "--p-depth": dot.depth } as CSSProperties}>
					<svg className='block size-full' fill='none' preserveAspectRatio='none' viewBox='0 0 8 8'>
						<circle cx='4' cy='4' fill={dot.color} r='4' />
					</svg>
				</div>
			))}
		</div>
	);
}

export function Divider() {
	return <ColorDots className='py-4' />;
}
