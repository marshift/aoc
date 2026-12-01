import { getInput } from "#shared/input.ts";

export type Part = (input: string) => string | number | void;

const [year, day, part] = Deno.args.map(Number);

const parts = await import(`../${year}/${day}.ts`) as Record<string, Part>;
const input = await getInput(year, day);

console.log(parts[`part${part}`](input));
