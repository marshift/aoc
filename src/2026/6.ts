import type { Part } from "#shared/runner.ts";

const testInput = `
7-8
6-9,8
1-4,6
5-7,6,2
9-2,4
3-1
8-3
`.trim();

export const part1: Part = (input) => {
	const lights = input.split("\n").map((raw) => {
		const data = raw.split("-");
		return {
			id: Number(data[0]),
			connections: data[1].split(",").map(Number),
		};
	});

	const graph = new Map<number, Set<number>>();
	for (const light of lights) {
		const node = graph.getOrInsert(light.id, new Set());
		for (const connection of light.connections) {
			node.add(connection);
			graph.getOrInsert(connection, new Set()).add(light.id);
		}
	}

	let bestNodes = new Array<number>();
	let bestEccentricity = Infinity;
	for (const start of graph.keys()) {
		const distances = new Map<number, number>().set(start, 0);

		const queue = [start];
		while (queue.length) {
			const current = queue.shift()!;
			for (const sibling of graph.get(current)!) {
				if (distances.has(sibling)) continue;

				distances.set(sibling, distances.get(current)! + 1);
				queue.push(sibling);
			}
		}

		const currEccentricity = Math.max(...distances.values());
		if (currEccentricity < bestEccentricity) {
			bestEccentricity = currEccentricity;
			bestNodes = [start];
		} else if (currEccentricity === bestEccentricity) {
			bestNodes.push(start);
		}
	}

	return bestNodes[0];
};

export const part2: Part = (input) => {
};
