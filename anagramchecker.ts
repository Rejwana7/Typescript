// Anagram checker

const word1: string = "race";

const word2: string = "care";

const char1 = word1.split("")
const char2 = word2.split("")
char1.sort() //ascending order 
char2.sort()
if(char1.join("") === char2.join("")){
    console.log("Anagram");

} else {

    console.log("Not anagram");

}




// const isAnagram = (str1: string, str2: string): boolean => {

//     const count = new Map<string, number>();

//     const first: string = str1.toLowerCase();
//     const second: string = str2.toLowerCase();

//     if (first.length !== second.length) {
//         return false;
//     }

//     for (const char of first) {

        
//         count.set(char,(count.get(char) ?? 0)+1);
//     }

//     for (const char of second) {

//         if (!count.has(char)) {
//             return false;
//         }

//         count.set(char, count.get(char)! - 1);
//     }

//     return true;
// };

// console.log(isAnagram("listen", "silent"));
// console.log(isAnagram("hello", "world"));
