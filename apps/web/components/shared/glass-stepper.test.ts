import { describe, expect, it } from "bun:test";

function clampValue(val: number, min: number, max: number, step: number): number {
	let clamped = Math.min(max, Math.max(min, val));
	if (step < 1) {
		const decimals = step.toString().split(".")[1]?.length || 1;
		clamped = Number(clamped.toFixed(decimals));
	} else {
		clamped = Math.round(clamped);
	}
	return clamped;
}

function formatDisplay(val: number, showSign: boolean) {
	const prefix = showSign && val > 0 ? "+" : "";
	return `${prefix}${val}`;
}

describe("GlassStepper logic", () => {
	it("membatasi nilai dalam rentang min dan max", () => {
		expect(clampValue(15, -10, 10, 1)).toBe(10);
		expect(clampValue(-20, -10, 10, 1)).toBe(-10);
		expect(clampValue(5, -10, 10, 1)).toBe(5);
	});

	it("menangani step desimal dengan presisi pecahan", () => {
		expect(clampValue(20.04, 10, 25, 0.1)).toBe(20);
		expect(clampValue(20.55, 10, 25, 0.5)).toBe(20.6);
	});

	it("memformat tanda positif jika showSign bernilai true", () => {
		expect(formatDisplay(2, true)).toBe("+2");
		expect(formatDisplay(0, true)).toBe("0");
		expect(formatDisplay(-3, true)).toBe("-3");
		expect(formatDisplay(2, false)).toBe("2");
	});
});
