// Sort Array in ascending order

const arr: number[] = [78, 35, 1, 3, 90, 34, 6, 55, 20];
console.log(arr.length-1)

for(let i:number =0;i<arr.length;i++){
     for (let j: number = i + 1; j <= arr.length - 1; j++) {

        if(arr[i]>arr[j]){
            let temp:number = arr[i];
            arr[i]=arr[j];
            arr[j]=temp;


        }



     }     
}

console.log(arr)