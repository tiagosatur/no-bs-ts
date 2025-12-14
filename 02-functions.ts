// How to work with functions?
function addNumbers(a: number, b: number): number {
  return a + b;
}

export const addStrings = (a: string, b: string = ''): string => {
  //   return `${a} ${b}`;
  return `${a} ${b}`;
};

// | is a union type: take one type OR another type
export const format = (title: string, param: string | number): string => {
  return `${title} ${param}`;
};

// return void means your not to return anything at all
export const printFormat = (title: string, param: string | number): void => {
  console.log(format(title, param));
};

// How to type a promise?
export const fetchData = (url: string): Promise<string> => {
  return Promise.resolve(`Data from ${url}`);
};

// Take multiple arguments and coalesce them into an array?
export function introduce(salutation: string, ...names: string[]) {
  return `${salutation} ${names.join(' ')}`;
}

export const getName = (user: { first: string; last: string }): string => {
  return `${user?.first ?? 'first'} ${user?.last ?? 'last'}`;
};

export default addNumbers;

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
