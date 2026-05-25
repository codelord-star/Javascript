const fruits=["Apples", "Bananas", "Cherries","Oranges", "Watermelons"];

console.log(fruits)
console.log(fruits[2])
console.log("I love eating " + fruits[1])
fruits.push("Avocado");
fruits.pop()

for(const n of fruits){
    console.log(n)
}

for(let i=0; i<fruits.length;i++){
    console.log(fruits[i])
}

