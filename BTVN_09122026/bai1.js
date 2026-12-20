

function fizzBuzz(number){
    if(number % 3 == 0){
        console.log("Fizz");
        return;
    };
    if(number % 5 == 0){
        console.log("Buzz");
        return;
    };
    if(number % 5 == 0 && number % 3 == 0){
        console.log("FizzBuzz");
        return;
    }
    else{
        console.log(number);
        return;
    };
}

fizzBuzz(-2);


