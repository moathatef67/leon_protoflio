// Add Variables Here
let numberOne = 10;
let numberTow = 20;
// Ouput
console.log("10" + "20"); // Normal Concatenate => 1020
console.log(typeof (numberOne + numberTow)); // Normal Concatenate => String
console.log(`${numberOne + numberTow}`); // Template Literals Way => 1020
console.log(typeof (`${numberOne + numberTow}`)); // Template Literals Way => String

console.log(numberOne + numberOne);
/*
  Normal Concatenate
  20
  10
*/

console.log(`${numberOne}
${numberTow}`);
/*
  Template Literals Way
  20
  10
*/