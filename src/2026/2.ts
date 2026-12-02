import type { Part } from "#shared/runner.ts";

const WAYPOINTS = "roygbv";

function getDistance(input: string) {
	let currIdx = 0;
	let distance = 0;

	for (const instruction of input) {
		const nextIdx = WAYPOINTS.indexOf(instruction);

		distance += currIdx >= nextIdx
			? WAYPOINTS.length - currIdx + nextIdx
			: nextIdx - currIdx;

		currIdx = nextIdx;
	}

	return distance;
}

export const part1: Part = (input) => {
	const testInputs = [
		"roygbv", // 11
		"vbgyor", // 30
		"vvvvvv", // 35
	];

	return getDistance(input);
};

export const part2: Part = (input) => {
};
