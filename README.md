# No BS TypeScript

Code examples and notes from [Jack Herrington's "No BS TS" YouTube course](https://www.youtube.com/watch?v=LKVHFHJsiO0).

A practical, no-nonsense approach to learning TypeScript fundamentals.

## Getting Started

```bash
# Install dependencies
yarn install

# Run a TypeScript file
npx ts-node 01-basics.ts
```

## Course Content

### 01 - Basics

Introduction to TypeScript type annotations:

- Primitive types: `string`, `number`, `boolean`
- Arrays and generic `Array<T>` syntax
- Object typing with inline types
- `Record<K, V>` utility type for key-value pairs
- `RegExp` type

### 02 - Functions

Typing functions in TypeScript:

- Parameter and return type annotations
- Default parameter values
- Union types with `|`
- `void` return type
- `Promise<T>` for async functions
- Rest parameters with `...args`
- Object parameters with inline types

### 03 - Function Callbacks

Working with functions as values:

- Callback function parameters
- `type` aliases for function signatures
- Higher-order functions (functions returning functions)
- Closures in TypeScript

### 04 - Function Overloading

Advanced function patterns:

- Function overloading with multiple signatures
- `unknown` type
- Type narrowing with `typeof`
- `keyof` operator for type-safe object access
- Type assertions with `as`

### 05 - Optionals

Handling optional values:

- Optional parameters with `?`
- Optional interface properties
- Optional chaining `?.`
- Nullish coalescing `??`
- Non-null assertion `!` (use sparingly)
- Optional callback invocation `callback?.()`

## Key Concepts

### When are types enforced?

At **compile time**, not runtime. TypeScript types are erased during compilation — they don't exist in the final JavaScript.

### Running the examples

```bash
# Compile and run with ts-node
npx ts-node <filename>.ts

# Or compile to JavaScript first
npx tsc <filename>.ts
node <filename>.js
```

### Quick tip

In VS Code/Cursor, hover over a variable or press `Cmd+K Cmd+I` to see its inferred type.

## License

MIT

