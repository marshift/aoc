export const getInput = (year: number, day: number) =>
	fetch(`https://adventofcode.com/${year}/day/${day}/input`, {
		headers: { Cookie: `session=${Deno.env.get("SESSION_TOKEN")}` },
	})
		.then((r) => r.text())
		.then((t) => t.trim());
