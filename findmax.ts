const numbers: number[] = [5, 9, 10, 6, 7];

const findMax = (numbers: number[]): number => {

    if (numbers.length === 0) {
        throw new Error("Array cannot be empty");
    }

    let max: number = numbers[0];

    for (let i: number = 1; i < numbers.length; i++) {

        if (numbers[i] > max) {
            max = numbers[i];
        }
    }

    return max;
};

const max: number = findMax(numbers);

console.log(max);