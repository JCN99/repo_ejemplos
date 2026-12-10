// Ejercicio 1 - Tipo A

function sumaEdades(edades) {
  let menores = 0;
  let mayores = 0;

  for (let i = 0; i < edades.length; i++) {
    if (edades[i] >= 18) {
      mayores = mayores + edades[i];
    } else {
      menores = menores + edades[i];
    }
  }
  console.log("La suma total de mayores de edad es: " + mayores);
  console.log("La suma total de menores de edad es: " + menores);
}

let edades = [15, 22, 16, 45, 12, 33, 19, 58, 27, 7];
sumaEdades(edades);

// Ejericio 3 - Tipo B

function sumaParesImpares(array) {
  let pares = 0;
  let impares = 0;
  for (let i = 0; i < array.length; i++) {
    if (array[i] % 2 === 0) {
      pares = pares + array[i];
    } else {
      impares = impares + array[i];
    }
  }
  console.log("La suma total de edades pares es: " + pares);
  console.log("La suma total de edades impares es: " + impares);
}

let pepe = [4, 19, 16, 51, 11, 30, 19, 58, 77, 44];
sumaParesImpares(pepe);

// Ejercicio 2 - Tipo B

function eliminaEspacios(cadena) {
  let res = "";

  for (let i = 0; i < cadena.length; i++) {
    if (cadena.charAt(i) !== " ") {
      res = res + cadena.charAt(i);
    }
  }
  return res;
}

let cadena = "esta Cadena Es Del Ejercicio 2";

console.log(eliminaEspacios(cadena));
