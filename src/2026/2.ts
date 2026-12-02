import type { Part } from "#shared/runner.ts";

const waypoints = "roygbv".repeat(10000); // TODO: I'm having trouble with handling looping distance, so fuck it, just make the string longer LMAO

export const part1: Part = (input) => {
	const testInputs = [
		"roygbv", // 11
		"vbgyor", // 30
		"vvvvvv", // 35
	];

	let currIdx = 0;
	let distance = 0;

	for (const instruction of input) {
		const nextIdx = waypoints.indexOf(instruction, currIdx + 1);
		distance += nextIdx - currIdx;
		currIdx = nextIdx;
	}

	return distance;
};

export const part2: Part = (input) => {
};
