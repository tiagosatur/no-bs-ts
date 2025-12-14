function printIngredients(qtd: string, ingredient: string, extra?: string) {
  console.log('🚀 ~ qtd:', qtd, ingredient, extra ?? '');
}

printIngredients('1 cup', 'Flower');
printIngredients('1 cup', 'Flower', 'something more');

interface User {
  id: string;
  info?: {
    email?: string;
  };
}

function getEmail(user: User): string {
  if (user.info) {
    // If you know better than TS that email exists (not null),
    // put exclamation mark
    // return user.info.email!;
    // return user.info.email // type 'string | undefined' is not assignable to type 'string' (the return type)
    return user?.info?.email ?? '';
  }
  return '';
}

function getEmailEasy(user: User): string {
  return user?.info?.email ?? '';
}

function callMeMaybe(x: number, y: number, callback?: () => void) {
  console.log(x, y);

  // Instead of
  if (callback) {
    callback();
  }
  // Do
  callback?.();
}
