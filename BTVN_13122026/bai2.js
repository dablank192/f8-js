const sumDigits = (n) => {
    if (n < 10) return n;

    return n % 10 + sumDigits(Math.floor(n / 10));
};

console.log(sumDigits(1234));
console.log(sumDigits(9));
console.log(sumDigits(1005));

const flatten = (arr) => {
    if (arr.length === 0) return [];

    const first = arr[0];
    const rest = arr.slice(1);

    if (Array.isArray(first)) {
        return flatten(first).concat(flatten(rest));
    }

    return [first].concat(flatten(rest));
};

console.log(flatten([1, [2, 3], [4, [5, [6]]]]));
console.log(flatten([]));
console.log(flatten([[["a"]], "b"]));

const fib = (n) => {
    if (n <= 1) return n;

    return fib(n - 1) + fib(n - 2);
};

const fibMemo = (n, memo = {}) => {
    if (n <= 1) return n;
    if (memo[n] !== undefined) return memo[n];

    memo[n] = fibMemo(n - 1, memo) + fibMemo(n - 2, memo);
    return memo[n];
};

console.log(fib(10));
console.time("fib(40)");
console.log(fib(40));
console.timeEnd("fib(40)");

console.log(fibMemo(50));
console.time("fibMemo(100)");
console.log(fibMemo(100));
console.timeEnd("fibMemo(100)");


