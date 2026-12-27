const numbers = [3, 7, 3, 12, 7, 8, 15, 12, 20, 3];


const removeDuplicate = (numbers) => {
    const newList = [];

    numbers.forEach(t => {
        if(newList.indexOf(t) == -1){
            newList.push(t);
        }
    });

    return newList;
}

const countOccurences = (numbers, value) => {
    let totalOccur = 0;

    numbers.forEach(t => {
        if(numbers.indexOf(t) == value){
            totalOccur++;
        }
    });

    return totalOccur;
}

const reverseArray = (numbers) => {
    const result = [];

    for (let i = numbers.length - 1; i >- 0; i--){
        result.push(numbers[i]);
    }

    return result;
}


const sortAscending = (numbers) => {
    const result = [...numbers];

    for (let i = 0; i < result.length - 1; i++) {
        for (let j = i + 1; j < result.length; j++) {
            if (result[i] > result[j]) {
                const temp = result[i];
                result[i] = result[j];
                result[j] = temp;
            }
        }
    }

    return result;
};