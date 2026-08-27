import http = require("http");

const numbers: number[] = [2,7,6,9,8,3];

let max: number = numbers[0];
let secondMax:number=numbers[0]

for(let i=1; i<numbers.length; i++){
    if(numbers[i]>max){
        secondMax=max
        max=numbers[i]


    }
    else if(numbers[i]>secondMax && numbers[i]<max){
        secondMax=numbers[i];
    }
}
console.log(secondMax)