import type { Part } from "#shared/runner.ts";

const testInput = `
#.###
.##.#
##.##
.#.#.
.##.#
`.trim();

export const part1: Part = (input) => {
	const grid = input.split("\n").map((r) => r.split(""));
	const rows = grid.length;
	const cols = grid[0].length;

	let count = 0;
	for (let y = 0; y < rows; y++) {
		for (let x = 0; x < cols; x++) {
			for (let size = 1; y + size < rows && x + size < cols; size++) {
				if (
					[
						grid[y][x], // Top left
						grid[y][x + size], // Top right
						grid[y + size][x], // Bottom left
						grid[y + size][x + size], // Bottom right
					].every((corner) => corner === "#")
				) count++;
			}
		}
	}

	return count;
};

export const part2: Part = (input) => {
};
