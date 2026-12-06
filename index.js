let a= 8
let b= 12

a = a+b
b= a-b
a= a-b
console.log("After swapping: a =", a, "b =", b)


function isEven(num){
    if(num % 2 === 0){
        return true
    }
    return false
}
console.log(isEven(4)) // true;
console.log(isEven(5)) // false;


function largest(a, b, c) {
     if(a>=b && a>=c){
         return a;
     }
     else if(b>=a && b>=c){
         return b;
     }
     else{
         return c;
     }
}


console.log(largest(4, 7, 2)); // 7


// p-5
function celciusToFahrenheit(celsius) {
  let fahrenheit = (celsius * 9/5) + 32;
  return fahrenheit;
}
console.log(celciusToFahrenheit(0)); // 32
console.log(celciusToFahrenheit(100)); // 212

function positiveOrNegativeorzero(n) {
         if(n>0){
            return "positive"
         }
         else if(n<0){
            return "negative"
         }
         else {
            return  "zero"
         }
           
}
console.log(positiveOrNegativeorzero(0));