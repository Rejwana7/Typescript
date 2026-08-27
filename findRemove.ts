const myStr: string = "programming";

const chars: string[] = myStr.split("");

const uniqueSet: Set<string> = new Set();

const duplicateSet: Set<string> = new Set();

for (const ch of chars) {

    if (uniqueSet.has(ch)) {
        duplicateSet.add(ch);
    } else {
        uniqueSet.add(ch);
    }
}

let uniqueChars: string = "";

let duplicateChars: string = "";

for (const ch of uniqueSet) {

    uniqueChars += ch;

}

for (const ch of duplicateSet) {

    duplicateChars += ch;

}

console.log(uniqueSet);

console.log(duplicateSet);

console.log(uniqueChars);

console.log(duplicateChars);