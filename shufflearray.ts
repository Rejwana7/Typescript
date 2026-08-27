const arr: number[] = [50, 80, 92, 15, 61, 10, 78, 28, 44];

for(let i : number = 0 ; i< arr.length; i++){
    let randomIndex:number=Math.floor(Math.random()*arr.length);
    // console.log(randomIndex)
    const temp:number=arr[randomIndex];
    arr[randomIndex]=arr[i];
    arr[i]=temp;



}
console.log(arr)




// const shuffleArray = (numbers: number[]): number[] => {

//     for (let i = numbers.length - 1; i > 0; i--) {

//         const j = Math.floor(Math.random() * (i + 1));

//         [numbers[i], numbers[j]] = [numbers[j], numbers[i]];
//     }

//     return numbers;
// };

// const numbers: number[] = [1, 2, 3, 4, 5];

// console.log(shuffleArray(numbers));