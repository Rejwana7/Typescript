let myStr:string="abcde";
let chars : string[]=myStr.split("");
// console.log(chars)
let reversed:string=""
for(let i: number = chars.length-1;i>=0 ; i--){
    reversed+=chars[i];


}
console.log(reversed);

// const reverseString = (str: string): string => {

//     let result: string = "";

//     for (let i: number = str.length - 1; i >= 0; i--) {
//         result += str[i];
//     }

//     return result;
// };

// console.log(reverseString("hello"));