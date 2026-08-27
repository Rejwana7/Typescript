// const myStr: string = "I am a SQA Engineer";

// let chars: string[]= myStr.toLowerCase().split("");

// for(let i=0; i< chars.length;i++){
//     if(chars[i]==='a' || chars[i] ==="e" || chars[i]==='i' || 
//         chars[i]==='o' || chars[i]==='u')
//         console.log(chars[i])
// }

const findVowels=(str:string):{result:string,total:number}=>{
   let vowels:string="";
   let count:number=0;

   for(let i=0; i<str.length;i++){
    if("aeiou".includes(str[i].toLowerCase())){
          vowels+=str[i];
          count++;
}
}

    return {
        result: vowels,
        total: count
    };
};

const mystr = findVowels("Hello World");

console.log("Vowels:", mystr.result);
console.log("Count:", mystr.total);