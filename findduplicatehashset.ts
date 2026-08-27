const numbers: number[] = [1, 2, 3, 1, 2, 4, 5, 6, 3, 3, 1, 4];

const uniqueSet: Set<number>= new Set();
const duplicateSet: Set<number> = new Set();

for(let i=0; i<numbers.length; i++){
    if(uniqueSet.has(numbers[i])){
        duplicateSet.add(numbers[i])
    }
    else {
          uniqueSet.add(numbers[i]);
    }

}
console.log(duplicateSet);

//Set → unique values / আগে দেখেছি কিনা
//Map → key-এর সাথে value/count রাখা