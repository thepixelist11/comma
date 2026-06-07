function encodeValue(n) {
    const memo = new Map();

    function dp(depth, value) {
        const key = depth + "," + value;

        if (memo.has(key)) return memo.get(key);
        if (value === 0) return { cost: 0, text: "" };

        const weight = 1 << depth;

        let best = { cost: Infinity, text: null };

        const maxK = Math.floor(value / weight);

        for (let k = 0; k <= maxK; k++) {
            const used = k * weight;
            const rem = value - used;

            const commas = ",".repeat(k);

            if (rem === 0) {
                const text = commas ? `[${commas}]` : "[]";
                const cost = text.length;

                if (cost < best.cost) {
                    best = { cost, text };
                }
                continue;
            }

            const child = dp(depth + 1, rem);

            const text = `[${commas}${child.text}]`;
            const cost = commas.length + 2 + child.cost;

            if (cost < best.cost) {
                best = { cost, text };
            }
        }

        memo.set(key, best);
        return best;
    }

    return dp(0, n).text;
}

function encodeString(str) {
    return `[${[...str]
        .map(ch => encodeValue(ch.codePointAt(0)))
        .join(",")}]`;
}

////////////////////////////////////////////////

import readline from "readline";

const rl = readline.createInterface({
    input: process.stdin,
    output: process.stdout,
});

rl.on("line", (input) => {
    const result = encodeString(input);
    console.log(result);
});
