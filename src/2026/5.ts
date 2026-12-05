import type { Part } from "#shared/runner.ts";

const testInput = `[9] [*9] [/2] [1->9] [oct] [bksp]`;

const generateOps = (input: string): Array<(curr: number) => number> => input.split(" ").map((raw) => {
	raw = raw.slice(1, -1); // Saves having to handle the [ and ]
	if (raw.match(/^\d$/)) {
		const value = Number(raw);
		return (curr) => curr === 0 ? value : Number(`${curr}${value}`);
	} else if (raw.match(/^\*\d$/)) {
		return (curr) => curr * Number(raw[1]);
	} else if (raw.match(/^\/\d$/)) {
		return (curr) => Math.floor(curr / Number(raw[1]));
	} else if (raw.match(/^\d->\d$/)) {
		return (curr) => Number(String(curr).replaceAll(raw[0], raw[3]));
	} else if (raw === "oct") {
		return (curr) => Number(curr.toString(8));
	} else if (raw === "bksp") {
		return (curr) => curr < 10 ? 0 : Number(String(curr).slice(0, -1));
	} else {
		throw new Error("Unsupported operation");
	}
});

export const part1: Part = (input) => {
	const ops = generateOps(input);
	return (function solve(nums = new Set<number>(), curr = 0, iter = 0) {
		nums.add(curr);
		if (iter === 3) return;
		ops.forEach((op) => solve(nums, op(curr), iter + 1));
		return nums.values().reduce((a, b) => a + b);
	})();
};

export const part2: Part = (input) => {
	const ops = generateOps(input);
	return (function solve(nums = new Set<number>(), curr = 0) {
		if (curr > 9999 || nums.has(curr)) return;
		nums.add(curr);
		ops.forEach((op) => solve(nums, op(curr)));
		return nums.values().reduce((a, b) => a + b);
	})();
};
