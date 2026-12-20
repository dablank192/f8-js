function findGCD(a, b) {
    while (b !== 0) {
        let remainder = a % b;
        a = b;
        b = remainder;
    }

    return a;
}

function findLCM(a, b) {
    return (a * b) / findGCD(a, b);
}

console.log(findGCD(12, 18));
console.log(findGCD(7, 13));
console.log(findLCM(4, 6));
console.log(findLCM(5, 7));
