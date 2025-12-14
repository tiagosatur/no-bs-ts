var userName = 'tiago';
var hasLoggedIn = true;
// hasLoggedIn += ' satur';
userName += ' satur';
console.log(hasLoggedIn); // true satur
/**
 yarn init -y
 ts-node is a wrapper around node that works on TS files
    yarn add typescript ts-node -D
 
 Initialize a typescript config file
  npx tsc --init


 npx ts-node basics.ts
 change basics.js to a .ts file

 How to know the variable type?
  Select hasLoggedIn and type cmd+k cmd+i
  you can copy the type and paste in the variable
 */
var myNumber = 0;
var myRegex = /foo/;
var names = userName.split(' ');
var myValues = [123]; // Using generic Array type
// I can have an array of numbers and strings, its called Tupple, talk later.
// Write your object var, assign values and copy the type.
var myPerson = {
    first: 'Jo',
    last: 'Dias',
    cool: true,
};
// How can we type object key value pairs?
// We can use the utility type Record
var ids = {
    10: 'a',
    20: 'b',
};
// You can't:
//ids[30] = 'c'
// Because Property '30' does not exist on type...
var newIds = {
    10: 'a',
    20: 'b',
};
// Now it is possible:
newIds[30] = 'c';
// CONDITIONS AND EXPRESSIONS
