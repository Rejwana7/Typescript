// Find frequency of String

const myStr: string = "programming";

const chars: string[] = myStr.split("");

const frequencyMap: Map<string, number> = new Map();

for (const ch of chars) {
     frequencyMap.set(ch,(frequencyMap.get(ch)|| 0)+1)

}
console.log(frequencyMap);