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

export const part1: Part = (input) => {
	const ids = input.split("\n");
	const occurances: Record<string, number> = {};

	for (const id of ids) {
		if (id in occurances) occurances[id]++;
		else occurances[id] = 1;
	}

	const top3 = Object.entries(occurances).sort(([, a], [, b]) => b - a).slice(0, 3).map((o) => Number(o[0]));
	return top3.reduce((a, b) => a * b);
};

export const part2: Part = (input) => {
	const ids = input.split("\n");
	const occurances: Record<string, number> = {};

	for (const id of ids) {
		if (id in occurances) occurances[id]++;
		else occurances[id] = 1;
	}

	const top3 = Object.entries(occurances).sort(([, a], [, b]) => a - b).slice(0, 3).map((o) => Number(o[0]));
	return top3.reduce((a, b) => a * b);
};
