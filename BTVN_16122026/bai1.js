const scores = [7, 8.5, 4, 9, 6, 3.5, 10, 5, 8, 2];


const getAverage = (scores) => {
    let avgScore = 0;

    scores.map(t => {
        (avgScore += t) / scores.length;
    });

    return avgScore;
}


const getMax = (scores) =>{
    let max = scores[0];

    scores.forEach(t => {
        if(t > max){
            max = t;
        }
    });

    return max;
}

const getMin = (scores) => {
    let min = scores[0];

    scores.forEach(t => {
        if(t < min){
            min = t;
        }
    });

    return min;
}

const countPassed = (scores) => {
    let result = [];

    scores.forEach(t => {
        if(t >= 5){
            result.push(t);
        }
    });

    return result.length;
}

const getFailedScore = (scores) => {
    let result = [];
    
    scores.forEach(t => {
        if(t < 5){
            result.push(t);
        }
    });

    return result;
}


console.log(`Trung bình: ${getAverage(scores)}`);
console.log(`Cao nhất: ${getMax(scores)}`);
console.log(`Thấp nhất: ${getMin(scores)}`);
console.log(`Điểm chưa đạt: ${getFailedScore(scores)}`);