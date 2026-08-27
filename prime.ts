const isPrime = (num: number): boolean => {

    if (num < 2) {
        return false;
    }

    for (let i: number = 2; i <= Math.sqrt(num); i++) {

        if (num % i === 0) {
            return false;
        }
    }

    return true;
};

console.log(isPrime(29));