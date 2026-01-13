console.log("Samir Ansari");
// global scope
let a = 14;
var b = 6;
console.log(a+b);
console.log(typeof a, typeof b);

{ 
    // block scope
    // let a = 15;
    console.log(a)
}

// data types
let x = "Samir";
let y = 22;
let z = 3.55;
const p = true;
let q = undefined;
let r = null; 
console.log(x,y,z,p,q,r);
console.log(typeof x,typeof y,typeof z,typeof p,typeof q,typeof r);

// objects
let o = {
    Name : "Samir Ansari",
    // "" are use when we use space in variable name
    "Job code" : 5600
}
console.log(o);
// use for alter/change/add any extra key-pair values in objects
o.Salary = "100 crores"
console.log(o);
o.Salary = "500 crore;"
console.log(o);