function saludar() {
  console.log("Hola, buenos días");
}

function saludar2(nombre) {
  console.log("Esto es otro saludo " + nombre);
}

saludar2("Jorge");

function sumar(a, b) {
  return a + b;
}

function tabla_multiplicar(num) {
  for (let i = 1; i <= 10; i++) {
    console.log(num + " x " + i + " = " + num * i);
  }
}
tabla_multiplicar(9);

// Función que me devuelva true si un número que paso por parámetro es par

function esPar(a) {
  if (a % 2 === 0) {
    return true;
  } else {
    return false;
  }
}

console.log(esPar(97));

// Crear una función que devuelva el nº de vocales de una cadena

function comprobarAes(cadena) {
  let resultado = 0;
  for (let i = 0; i < cadena.length; i++) {
    if (cadena.charAt(i) === "a" || cadena.charAt(i) === "A") {
      resultado++;
    }
  }
  return resultado;
}

let p = "ala";
console.log(comprobarAes(p));
