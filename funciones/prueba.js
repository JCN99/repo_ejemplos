function saludar() {
  console.log("Hola, buenos días");
}

function saludar2() {
  console.log("Esto es otro saludo");
}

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

function comprobarVocales(cadena) {
    
}
