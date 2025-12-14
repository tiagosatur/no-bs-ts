import addNumbers, { addStrings, getName } from './02-functions';

console.log(addNumbers(1, 2));
// console.log(addNumbers(1, 'jack')); // Argument of type 'string' is not assignable to parameter of type 'number'.

console.log(addStrings('Big', 'Bear'));
console.log(addStrings('Big'));
console.log(getName());
