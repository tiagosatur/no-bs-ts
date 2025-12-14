"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.arrayMutate = exports.printToFile = void 0;
// Function with callback param
function printToFile(text, callback) {
    console.log(text);
    callback();
}
exports.printToFile = printToFile;
// Function as argument and the callback with params
function arrayMutate(numbers, mutate) {
    return numbers.map(mutate);
}
exports.arrayMutate = arrayMutate;
console.log(arrayMutate([1, 2, 3], function (v) { return v * 10; }));
