import type { Part } from "#shared/runner.ts";

const testInput = `
57
57
55
57
76
78
57
45
43
78
43
76
43
78
57
45
57
76
43
43
76
`.trim();

function solve(input: string, compareFunc: (a: number, b: number) => number) {
	const occurrences: Record<string, number> = {};
	for (const id of input.split("\n")) {
		occurrences[id] ??= 0;
		occurrences[id]++;
	}

	return Object.entries(occurrences)
		.sort((a, b) => compareFunc(a[1], b[1]))
		.slice(0, 3)
		.map((o) => Number(o[0]))
		.reduce((a, b) => a * b);
}

export const part1: Part = (input) => solve(input, (a, b) => b - a);
export const part2: Part = (input) => solve(input, (a, b) => a - b);
