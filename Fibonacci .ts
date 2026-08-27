let n: number = 10;

let a: number = 0;
let b: number = 1;

// for(let i:number=0; i<=n;i++){
//     console.log(a)
//     let next :number = a+b;
//     a=b;
//     b=next;
// }





let result: string = "";

for (let i: number = 0; i < n; i++) {

    result += a + " ";

    let temp: number = a + b;

    a = b;

    b = temp;

}

console.log(result);

//result = result + (a + "");