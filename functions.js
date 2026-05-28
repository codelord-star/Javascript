//function with parameters
function greet(name,age){
    return `Hello ${name}. You are ${age} years old`;
}

console.log(greet("Hagee",18))

//function declaration
function add(a,b){
    return a+b;
}

// function expression
const multiply=function(a,b){
    return a*b;
}

//Arrow function
const subtract=(a,b)=> a-b;

console.log(subtract(37,15))

const square=number => number*number

const numbertype= number =>{
    if(number>0){
        return `${number} is positive`
    }else if(number<0){
        return `${number} is negative`
    }else{
        return `The number is zero`
    }
}

console.log(numbertype(48))
console.log(numbertype(-32))
console.log(numbertype(0))