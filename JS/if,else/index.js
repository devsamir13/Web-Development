let age = 1;

// conditional statement
/*if (age > 18){
    console.log("You can drive.");
}
else{
    console.log("You are not drive");
}*/

// if-else ladder
if (age >= 18) {
  console.log("You can drive.");
} 
else if (age == 1) {
  console.log("Are you kidding?");
} 
else {
  console.log("You can't drive");
}

// ternary operator
let a = 5;
let b = 2;
let c = a > b ? (a - b) : (b - a);
/*
translates to:
if(a>b){
    let c = a - b;
}
else {
    let c = a - b;
}

*/
console.log(c)
