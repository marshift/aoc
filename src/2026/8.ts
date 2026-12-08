import type { Part } from "#shared/runner.ts";

const testInput = `
Seed: abcde
Password start: 60
Password length: 8
`.trim();

// I have read through https://en.wikipedia.org/wiki/Triangular_number way too many times.
// Everything is triangles. I can see the individual triangles that make up the geometry of this room.
// Eric, why have you forsaken me?
function char(seed: string, idx: number) {
	if (idx < seed.length) return seed[idx];
	const offset = idx - seed.length;

	const root = Math.floor((Math.sqrt(8 * offset + 1) - 1) / 2);
	const num = (root * (root + 1)) / 2;

	return char(seed, root + (root - (offset - num)));
}

function generate(input: string, startOffset = 0) {
	const match = input.match(/Seed: ([a-z]*)\nPassword start: (\d*)\nPassword length: (\d*)/)!;
	const seed = match[1];
	const startIdx = (Number(match[2]) + startOffset) - 1;
	const length = Number(match[3]);

	return Array.from(
		{ length: (startIdx + length) - startIdx },
		(_, idx) => char(seed, startIdx + idx),
	).join("");
}

export const part1: Part = (input) => generate(input);
export const part2: Part = (input) => generate(input, 100000000000000);
