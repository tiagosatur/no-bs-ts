interface Coordinate {
  x: number;
  y: number;
}

// function parseCoordinate(obj: Coordinate): Coordinate {
//   return { ...obj };
// }

function parseCoordinateFromNumbers(x: number, y: number): Coordinate {
  return { x, y };
}

// Function overloading in Typescript
// Unknown: ...
function parseCoordinate(str: string): Coordinate;
function parseCoordinate(obj: Coordinate): Coordinate;
function parseCoordinate(x: number, y: number): Coordinate;
function parseCoordinate(arg1: unknown, arg2?: unknown): Coordinate {
  let coord: Coordinate = {
    x: 0,
    y: 0,
  };
  if (typeof arg1 === 'string') {
    arg1.split(',').forEach((arg) => {
      const [key, value] = arg.split(':');
      //   coord[key as 'x' | 'y'] = parseInt(value, 10);
      coord[key as keyof Coordinate] = parseInt(value, 10);
    });
  } else if (typeof arg1 === 'object') {
    coord = {
      ...(arg1 as Coordinate),
    };
  } else {
    coord = {
      x: arg1 as number,
      y: arg2 as number,
    };
  }

  return coord;
}

console.log(parseCoordinate({ x: 50, y: 40 }));
console.log(parseCoordinate(90, 90));
console.log(parseCoordinate('x:300,y:301'));
