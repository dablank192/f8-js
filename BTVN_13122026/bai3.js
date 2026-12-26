const capitalizeWords = (str) => {
    const trimmed = str.trim();
    if (trimmed === "") return "";

    return trimmed.split(/\s+/).map(word => {
        return word[0].toUpperCase() + word.slice(1).toLowerCase();
    }).join(" ");
};

console.log(capitalizeWords("xin chào   các bạn"));
console.log(capitalizeWords("  hỌC lẬP TRÌNH "));
console.log(capitalizeWords(""));

const isPalindrome = (str) => {
    const cleaned = str.replace(/[^a-z0-9]/gi, "").toLowerCase();
    let left = 0;
    let right = cleaned.length - 1;

    while (left < right) {
        if (cleaned[left] !== cleaned[right]) return false;
        left++;
        right--;
    }

    return true;
};

console.log(isPalindrome("level"));
console.log(isPalindrome("A man, a plan, a canal: Panama"));
console.log(isPalindrome("hello"));

const compress = (str) => {
    if (str === "") return "";

    let result = "";
    let count = 1;

    for (let i = 1; i <= str.length; i++) {
        if (i < str.length && str[i] === str[i - 1]) {
            count++;
        } else {
            result += str[i - 1] + count;
            count = 1;
        }
    }

    return result.length < str.length ? result : str;
};

const charCount = (str) => {
    const result = {};
    const cleaned = str.toLowerCase().replace(/\s/g, "");

    for (const char of cleaned) {
        result[char] = (result[char] || 0) + 1;
    }

    return result;
};

const mostFrequentChar = (str) => {
    const counts = charCount(str);
    let result = "";
    let maxCount = 0;

    for (const char of Object.keys(counts)) {
        if (counts[char] > maxCount) {
            maxCount = counts[char];
            result = char;
        }
    }

    return result;
};

console.log(compress("aaabbbcccd"));
console.log(compress("abc"));
console.log(charCount("Hello World"));
console.log(mostFrequentChar("Hello World"));
