import type { Part } from "#shared/runner.ts";

const WAYPOINTS = "roygbv";

export const part1: Part = (input) => {
	const testInputs = [
		"roygbv", // 11
		"vbgyor", // 30
		"vvvvvv", // 35
	];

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
};

export const part2: Part = (input) => {
	const testInputs = [
		"rybryb", // 32 (too short for this solution)
		"vrvbvg", // 33 (too short for this solution)

		"groovyyoyo", // 55 (He's GROOVY, and never GLOOBY!)
		"roygbvroygbvroygbv", // 103
	];

	return input.length * WAYPOINTS.length - (WAYPOINTS.length - 1);
};
