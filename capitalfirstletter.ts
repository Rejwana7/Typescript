const mystr: string = "rahim lives in sylhet";

let words: string[] = mystr.split(" ");
console.log(words)

//space → word আলাদা করবে
let res: string =" ";
for(let i:number=0; i<words.length;i++){
    console.log(words[i])
    const firstletter:string=words[i].charAt(0).toUpperCase();
    //console.log(firstletter)
    let otherchar:string=words[i].slice(1);
    let fullWord=firstletter+otherchar;
    res+=fullWord+ " ";
}

console.log(res.trim());

