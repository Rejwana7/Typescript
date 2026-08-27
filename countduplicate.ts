// Count duplicate numbers

// const numbers: number[] = [1, 2, 3, 1, 2, 4, 5, 6, 3, 3, 1, 4];
// const seen: number[] = [];
 
// for (let i: number = 0; i < numbers.length; i++) {
//       if (seen.includes(numbers[i])) {
//         continue;
//     }
//     let count:number=1;
//     for(let j=i+1;j<numbers.length;j++){
//         if(numbers[i]=== numbers[j]){
//             count++;
//         }
//     }
//     if(count>1){
//         console.log(numbers[i]+ "appears " + count+ "times")
//     }
//     seen.push(numbers[i]);
// }

const countDuplicates = (numbers: number[]) => {

  const count : {[key:number] : number} ={}
  //এই object-এর property/key হবে number,
  //  আর সেই property's value-ও হবে number।
     for (let i: number = 0; i < numbers.length; i++) {

        if (count[numbers[i]]) {
            count[numbers[i]]++;
        } else {
            count[numbers[i]] = 1;
        }
    }

    return count;
  
    
}

// const numbers: number[] = [1, 2, 2, 3, 3, 3, 4];

// console.log(countDuplicates(numbers));




// Count duplicate numbers using HashSet

const numbers: number[] = [1, 2, 3, 1, 2, 4, 5, 6, 3, 3, 1, 4];

const visitedSet: Set<number> = new Set();

for (let i: number = 0; i < numbers.length; i++) {

    if (visitedSet.has(numbers[i])) {

        continue;

    }

    let count: number = 1;

    for (let j: number = i + 1; j < numbers.length; j++) {

        if (numbers[i] === numbers[j]) {

            count++;

        }

    }

    if (count > 1) {

        console.log(numbers[i] + " appears " + count + " times");

    }

    visitedSet.add(numbers[i]);

}


//using map
// const countDuplicates = (numbers: number[]): Map<number, number> => {
//Map<   Key type,   Value type   >
     
   
//     const count = new Map<number, number>();

//     for (const num of numbers) {
//         count.set(num, (count.get(num) ?? 0) + 1);
//     }
//count.set(key, value);

//     return count;
// };

// console.log(countDuplicates([1, 2, 2, 3, 3, 3, 4]));

