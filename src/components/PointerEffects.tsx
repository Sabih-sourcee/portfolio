"use client";

import { useEffect, useRef } from "react";

const FINE_POINTER = "(hover: hover) and (pointer: fine)";
const REDUCE_MOTION = "(prefers-reduced-motion: reduce)";

/**
 * Pointer interactions adapted from the Synapse Folio template
 * (ai-designer-blueprint-portfolio-template-v1.21st.app):
 * a snapped grid cell that follows the pointer, and --mx/--my in [-1, 1]
 * for depth parallax. Both stay off for coarse pointers and reduced motion.
 * The native cursor is never hidden.
 */
export function PointerEffects() {
	const cellRef = useRef<HTMLDivElement>(null);

	useEffect(() => {
		const root = document.documentElement;
		const fine = window.matchMedia(FINE_POINTER);
		const reduce = window.matchMedia(REDUCE_MOTION);
		let frame = 0;
		let x = -1e4;
		let y = -1e4;

		const enabled = () => fine.matches && !reduce.matches;

		const hideCell = () => {
			const cell = cellRef.current;
			if (cell) cell.style.opacity = "0";
		};

		const paint = () => {
			frame = 0;
			if (!enabled()) return;

			const width = window.innerWidth || 1;
			const height = window.innerHeight || 1;
			const mx = Math.max(-1, Math.min(1, (x / width) * 2 - 1));
			const my = Math.max(-1, Math.min(1, (y / height) * 2 - 1));
			root.style.setProperty("--mx", mx.toFixed(3));
			root.style.setProperty("--my", my.toFixed(3));

			const cell = cellRef.current;
			if (!cell) return;

			// The template cell only lives on the blueprint board, not on the copy.
			// Here the board is the empty margin around the text column.
			const column = document.querySelector("[data-pointer-column]");
			if (column) {
				const rect = column.getBoundingClientRect();
				if (x >= rect.left && x <= rect.right && y >= rect.top && y <= rect.bottom) {
					cell.style.opacity = "0";
					return;
				}
			}

			// Same snap as the template board: cell = width / 12, dropped outside the grid.
			const size = width / 12;
			const col = Math.floor(x / size);
			const row = Math.floor(y / size);
			const rows = Math.round(height / size);
			if (col < 0 || row < 0 || col >= 12 || row >= rows) {
				cell.style.opacity = "0";
				return;
			}
			cell.style.width = `${size}px`;
			cell.style.height = `${size}px`;
			cell.style.transform = `translate(${col * size}px, ${row * size}px)`;
			cell.style.opacity = "1";
		};

		const onMove = (event: PointerEvent) => {
			if (!enabled()) return;
			if (event.pointerType === "touch") return;
			x = event.clientX;
			y = event.clientY;
			if (!frame) frame = requestAnimationFrame(paint);
		};

		const onLeave = () => {
			x = -1e4;
			y = -1e4;
			root.style.setProperty("--mx", "0");
			root.style.setProperty("--my", "0");
			hideCell();
		};

		const sync = () => {
			if (enabled()) {
				root.classList.add("pointer-fx");
				return;
			}
			root.classList.remove("pointer-fx");
			onLeave();
		};

		sync();
		window.addEventListener("pointermove", onMove, { passive: true });
		document.documentElement.addEventListener("pointerleave", onLeave);
		window.addEventListener("blur", onLeave);
		fine.addEventListener("change", sync);
		reduce.addEventListener("change", sync);

		return () => {
			cancelAnimationFrame(frame);
			window.removeEventListener("pointermove", onMove);
			document.documentElement.removeEventListener("pointerleave", onLeave);
			window.removeEventListener("blur", onLeave);
			fine.removeEventListener("change", sync);
			reduce.removeEventListener("change", sync);
			root.classList.remove("pointer-fx");
			root.style.removeProperty("--mx");
			root.style.removeProperty("--my");
		};
	}, []);

	return <div ref={cellRef} className='pointer-cell' aria-hidden='true' />;
}
