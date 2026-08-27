// Generate random password

const chars: string = "0123456789ABCDEFGHIJKLMNOPQRSTUVWXYZabcdefghijklmnopqrstuvwxyz!@#$%&";

const myChars=chars.split("");
// console.log(myChars);
  let password: string = "";
for(let i=0; i<8;i++){
    let RandomIndex= Math.floor(Math.random()*myChars.length);
    password+=myChars[RandomIndex];
}
console.log(password)
