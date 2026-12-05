import type { Part } from "#shared/runner.ts";

function processBarcode(barcode: string) {
	for (let length = 1; length < barcode.length; length++) {
		const insts = Array.from({ length }, (_, instIdx) => {
			for (let barcodeIdx = instIdx; barcodeIdx < barcode.length; barcodeIdx += length) {
				if (barcode[barcodeIdx] !== "?") return barcode[barcodeIdx];
			}
			return "?";
		});

		if (barcode.split("").every((char, idx) => char === insts[idx % insts.length] || char === "?")) return length;
	}

	return barcode.length;
}

export const part1: Part = (input) => {
	const testInput = `
rgbrgbrgbr
?rv
o??v???y
??bg?v??
??b?????
???
`.trim();

	return input.split("\n").reduce((a, b) => a + processBarcode(b), 0);
};

export const part2: Part = (input) => {
	const testInput = `
rro??
?g
?g???
??r?????
??g?
??
yy?v?o
???v
b?g??
?y??v?or
????r?o
??
?????
?r??v?r
	`.trim();

	return processBarcode(input.split("\n").join(""));
};
