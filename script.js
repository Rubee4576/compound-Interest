let P = 50000;   // Principle 
let r = 0.09;    // Rate of interest (9%)
let n = 4;       // Compounded 4 times per year 
let t = 3;       // Time in years 

let A = P * Math.pow((1 + r / n), (n * t));

let compoundInterest = A - P;

console.log("The compound interest after" + t + "years is:" + compoundInterest);