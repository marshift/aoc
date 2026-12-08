import type { Part } from "#shared/runner.ts";

const testInput = `
Seed: abcde
Password start: 60
Password length: 8
`.trim();

export const part1: Part = (input) => {
	const match = input.match(/Seed: ([a-z]*)\nPassword start: (\d*)\nPassword length: (\d*)/)!;
	return (function generate(seed: string[], start: number, length: number, step = 1): string {
		const stepIdx = step - 1;
		const startIdx = start - 1;

		seed.push(...seed.slice(stepIdx, stepIdx + step).reverse());

		return seed.length >= start + length
			? seed.slice(startIdx, startIdx + length).join("")
			: generate(seed, start, length, step + 1);
	})(match[1].split(""), Number(match[2]), Number(match[3]));
};

export const part2: Part = (input) => {
};
