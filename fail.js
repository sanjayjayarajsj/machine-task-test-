// call back
// function greet(name,call){
//     console.log("hello"+name)
// call()
// }
// function call2(){
//     console.log("goodbye")
// }
// greet("sanjay",call2)
// ----------------------------------



// const person=[
//     {name:" sanjay ",age:20},
//     {name:" arun ",age:32},
// ];
// let ba=person.reduce((a,b)=>a.age+b.age)
// console.log(ba)
// let ab=person.map(a=>({...a,name:a.name.toUpperCase()}))
// console.log(ab)
// let bc=person.map(a=>({...a,name:a.name.trim()}))
// console.log(bc)




// -------------------------------------------
const students = [
    { name: "   Alice", grade: "A" },
    {name:"james ",grade:"A"},
    { name: "Bob", grade: "B" },
    { name: "Charlie", grade: "D" },
    { name: "David", grade: "C" }
];
function getgrade(students){
    return students
        .filter(student => student.grade === "A")
        // .map(student => student.name.trim())
        .map(student=> student.name.toUpperCase());
        
}
console.log(getgrade(students));
// --------------------------------------------

// function capitalizeWords(str) {
//     return str
//         .split(" ")
//         .map(word => word.slice(0, -1) + word.slice(-1).toUpperCase())
//         .join("-");
// }
// console.log(capitalizeWords("hello world"));
// console.log(capitalizeWords("machine test ready"));
// console.log(capitalizeWords("javaScript is awesome"));

// let arr=[3,33,2,4,6,77,8,9,5]
// let x=arr.map(num=>num*2)
// console.log(x)

// const add = a => b => c => a + b + c;
// console.log(add(5)(10)(15));



function findLongestWord(sentence){
    let words = sentence.split(" ");
    let longestWord = words[0];

    for (let word of words) {
        if (word.length > longestWord.length) {
            longestWord = word;
        }
    }
    return longestWord;
}
console.log(findLongestWord("I love programming in JavaScript"));
console.log(findLongestWord("The quick brown fox"));
console.log(findLongestWord("One two three four"));


