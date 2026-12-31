const words = ["javascript", "html", "css", "react", "node", "typescript", "git"];


const result = words
.filter((word) => word.length > 4)
.map((word) => word[0].toUpperCase() + word.slice(1))
.join(", ");



// Phan B

const nested = [1, [2, 3], [4, [5, 6]], 7];

const flatted = nested.flat();

const fullFlatted = nested.flat(Infinity);

const combine = ["a", "b"].concat(["c"], ["d", "e"]);

const char = Array.from("hello");

const listZero = new Array(5).fill(0);

const lastChar = words.at(-1);