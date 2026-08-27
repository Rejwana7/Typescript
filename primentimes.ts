const isPrime=(num:number):boolean=>{
    if(num <2 ){
        return false;
    }
    for(let i:number = 2; i<= Math.sqrt(num);i++){
         if (num % i === 0) {
            return false;
        }
    }
    return true;
}

const PrintPrimes=(n:number):void =>{
      let count: number = 0;
    let num: number = 2;
    while(count <n){
        // console.log(count)
        if(isPrime(num)){
            console.log(num)
            count++;
        }
        num++;

    }

};

PrintPrimes(20);