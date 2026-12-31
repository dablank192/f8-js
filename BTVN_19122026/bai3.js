Array.prototype.myForEach = function (callback) {
    for (let i = 0; i < this.length; i++) {
        callback(this[i], i, this);
    }
};

Array.prototype.myMap = function (callback) {
    const result = [];

    for (let i = 0; i < this.length; i++) {
        result[i] = callback(this[i], i, this);
    }

    return result;
};

Array.prototype.myFilter = function (callback) {
    const result = [];

    for (let i = 0; i < this.length; i++) {
        if (callback(this[i], i, this)) {
            result[result.length] = this[i];
        }
    }

    return result;
};

Array.prototype.myFind = function (callback) {
    for (let i = 0; i < this.length; i++) {
        if (callback(this[i], i, this)) {
            return this[i];
        }
    }

    return undefined;
};

Array.prototype.mySome = function (callback) {
    for (let i = 0; i < this.length; i++) {
        if (callback(this[i], i, this)) {
            return true;
        }
    }

    return false;
};

Array.prototype.myEvery = function (callback) {
    for (let i = 0; i < this.length; i++) {
        if (!callback(this[i], i, this)) {
            return false;
        }
    }

    return true;
};

Array.prototype.myIncludes = function (value) {
    for (let i = 0; i < this.length; i++) {
        if (this[i] === value || (Number.isNaN(this[i]) && Number.isNaN(value))) {
            return true;
        }
    }

    return false;
};

Array.prototype.myReduce = function (callback, initialValue) {
    let result = initialValue;
    let startIndex = 0;

    if (arguments.length < 2) {
        if (this.length === 0) {
            throw new TypeError("Reduce of empty array with no initial value");
        }

        result = this[0];
        startIndex = 1;
    }

    for (let i = startIndex; i < this.length; i++) {
        result = callback(result, this[i], i, this);
    }

    return result;
};

const nums = [1, 2, 3, 4, 5];

nums.myForEach((n, i) => console.log(`${i}: ${n}`));
console.log(nums.myMap((n) => n * 2));
console.log(nums.myFilter((n) => n % 2 === 0));
console.log(nums.myFind((n) => n > 3));
console.log(nums.myFind((n) => n > 10));
console.log(nums.mySome((n) => n > 4));
console.log(nums.myEvery((n) => n > 0));
console.log(nums.myIncludes(3));
console.log(nums.myReduce((acc, n) => acc + n, 0));
console.log(nums.myReduce((acc, n) => acc * n));
console.log(nums);
