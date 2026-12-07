import type { Part } from "#shared/runner.ts";

const testInput = `
A is at 10606,13707
B is +17,-161 from A
C is -91,+60 from D
E is at 10379,13888
G is +0,-0 from H
SHOVEL is between F and C
F is at 9960,13817
D is between E and B
`.trim();

export const part1: Part = (input) => {
	// Start with explicit locations...
	const locations = Object.fromEntries(
		input.matchAll(/^(.*) is at (\d*),(\d*)$/gm)
			.map(([, name, x, y]) => [name, { x: Number(x), y: Number(y) }]),
	);

	// Then relative locations...
	const relativeLocations = [
		...input.matchAll(/^(.*) is (\+|-)(\d*),(\+|-)(\d*) (?<operation>from) (.*)$/gm),
		...input.matchAll(/^(.*) is (?<operation>between) (.*) and (.*)$/gm),
	];
	while (!locations.SHOVEL) {
		for (const loc of relativeLocations) {
			const name = loc[1];
			if (name in locations) continue;

			switch (loc.groups!.operation) {
				case "from": {
					const from = locations[loc[7]];
					if (!from) continue;

					locations[name] = {
						x: eval(`${from.x}${loc[2]}${loc[3]}`),
						y: eval(`${from.y}${loc[4]}${loc[5]}`),
					};
					break;
				}
				case "between": {
					const pointA = locations[loc[3]]; // https://song.link/y/HaD6lAYbLcs
					const pointB = locations[loc[4]];
					if (!pointA || !pointB) continue;

					locations[name] = {
						x: (pointA.x + pointB.x) / 2,
						y: (pointA.y + pointB.y) / 2,
					};
					break;
				}
			}
		}
	}

	return Object.values(locations.SHOVEL).join(",");
};

export const part2: Part = (input) => {
};
