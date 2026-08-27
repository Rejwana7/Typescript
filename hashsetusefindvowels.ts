// Find vowel in String using HashSet

const myStr: string = "I am a SQA Engineer";

const vowels: string = "aeiou";

let count: number = 0;

const uniquevowels:Set<string>=new Set();

const chars: string[] = myStr.toLowerCase().split("");
for(const char of chars){
    if(vowels.indexOf(char)!== -1){
        count++;
        uniquevowels.add(char)
    }
}

console.log("Total vowels found " + count);

console.log("Total unique vowel found " + uniquevowels.size);

console.log(uniquevowels);




// const findVowels = (str: string): void => {

//     const vowelsSet = new Set<string>();
//     let count: number = 0;

//     for (const char of str.toLowerCase()) {

//         if ("aeiou".includes(char)) {
//             count++;
//             vowelsSet.add(char);
//         }
//     }

//     console.log("Total vowels found", count);
//     console.log("Total unique vowel found", vowelsSet.size);
//     console.log(vowelsSet);
// };

// findVowels("I am a good girl");