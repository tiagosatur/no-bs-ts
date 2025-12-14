'use strict';
Object.defineProperty(exports, '__esModule', { value: true });
exports.getName =
  exports.introduce =
  exports.fetchData =
  exports.printFormat =
  exports.format =
  exports.addStrings =
    void 0;
// How to work with functions?
function addNumbers(a, b) {
  return a + b;
}
var addStrings = function (a, b) {
  if (b === void 0) {
    b = '';
  }
  //   return `${a} ${b}`;
  return ''.concat(a, ' ').concat(b);
};
exports.addStrings = addStrings;
// | is a union type: take one type OR another type
var format = function (title, param) {
  return ''.concat(title, ' ').concat(param);
};
exports.format = format;
// return void means your not to return anything at all
var printFormat = function (title, param) {
  console.log((0, exports.format)(title, param));
};
exports.printFormat = printFormat;
// How to type a promise?
var fetchData = function (url) {
  return Promise.resolve('Data from '.concat(url));
};
exports.fetchData = fetchData;
// Take multiple arguments and coalesce them into an array?
function introduce(salutation) {
  var names = [];
  for (var _i = 1; _i < arguments.length; _i++) {
    names[_i - 1] = arguments[_i];
  }
  return ''.concat(salutation, ' ').concat(names.join(' '));
}
exports.introduce = introduce;
var getName = function (user) {
  var _a, _b;
  return ''
    .concat(
      (_a = user === null || user === void 0 ? void 0 : user.first) !== null &&
        _a !== void 0
        ? _a
        : 'first',
      ' '
    )
    .concat(
      (_b = user === null || user === void 0 ? void 0 : user.last) !== null &&
        _b !== void 0
        ? _b
        : 'last'
    );
};
console.log(getName());
exports.getName = getName;
exports.default = addNumbers;
/*
# 1 Misconception
When types are enforced?
At compile time, not run time (run time checking would be expensive)
If you create a functions.test.js file and import a function you created from functions.ts file,
and you run it in the terminal (node functions.test.js), it will throw and error saying
the module was not found.
That is because you need to compile typescript (`npx tsc 01-functions.ts)
in order to have the module output in javascript.

*/
