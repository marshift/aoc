import type { Part } from "#shared/runner.ts";

const testInput = `
#.###
.##.#
##.##
.#.#.
.##.#
`.trim();

function parseGrid(input: string) {
	const grid = input.split("\n").map((r) => r.split(""));
	return {
		grid,
		rows: grid.length,
		cols: grid[0].length,
	};
}

const isTree = (char: string) => char === "#";

export const part1: Part = (input) => {
	const { grid, rows, cols } = parseGrid(input);

	let count = 0;
	for (let y = 0; y < rows; y++) {
		for (let x = 0; x < cols; x++) {
			for (let size = 1; size < Math.min(cols - x, rows - y); size++) {
				if (
					[
						grid[y][x], // Top left
						grid[y][x + size], // Top right
						grid[y + size][x], // Bottom left
						grid[y + size][x + size], // Bottom right
					].every(isTree)
				) count++;
			}
		}
	}

	return count;
};

export const part2: Part = (input) => {
	const { grid, rows, cols } = parseGrid(input);

	const points = new Set<string>();
	for (let y = 0; y < cols; y++) {
		for (let x = 0; x < rows; x++) {
			if (isTree(grid[y][x])) points.add(`${x},${y}`);
		}
	}

	let count = 0;
	for (let y = 0; y < rows; y++) {
		for (let x = 0; x < cols; x++) {
			for (let size = 1; size < Math.max(cols, rows); size++) {
				for (let rot = 0; rot < size; rot++) {
					if (
						[
							`${x},${y}`, // Top left
							`${x + size - rot},${y + rot}`, // Top right
							`${x - rot},${y + size - rot}`, // Bottom left
							`${x + size - rot * 2},${y + size}`, // Bottom right
						].every((s) => points.has(s))
					) count++;
				}
			}
		}
	}

	return count;
};
