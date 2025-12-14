// Function with callback param
export function printToFile(text: string, callback: () => void): void {
  console.log(text);
  callback();
}

export type MutationFunction = (v: number) => number;

// Function as argument and the callback with params
export function arrayMutate(
  numbers: number[],
  mutate: MutationFunction
): number[] {
  return numbers.map(mutate);
}

console.log(arrayMutate([1, 2, 3], (v) => v * 10)); // [ 10, 20, 30 ]

// What about functions that return functions (closures)?
type CreateAdderFunction = (val: number) => number;

export function createAdder(num: number): CreateAdderFunction {
  return (val: number) => val + num;
}
const addOne = createAdder(1);
console.log(addOne(55)); // 56
