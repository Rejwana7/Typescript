function factorial(n:number):number{
    if(n==1){
        return 1;
    }
    return n*factorial(n-1);
}
const result: number = factorial(4);

console.log(result);