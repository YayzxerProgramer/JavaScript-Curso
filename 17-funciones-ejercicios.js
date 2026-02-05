/*
Clase 32 - Ejercicios: Funciones
Vídeo: https://youtu.be/1glVfFxj8a4?t=14146
*/

// NOTA: Explora diferentes sintaxis de funciones para resolver los ejercicios

// 1. Crea una función que reciba dos números y devuelva su suma
function numeros(a, b) {
    return a + b
}
console.log(numeros(2, 3))

// 2. Crea una función que reciba un array de números y devuelva el mayor de ellos
function mayor(array = []) {
    
}
// 3. Crea una función que reciba un string y devuelva el número de vocales que contiene
function Vocales(cadena) {
    let vocales = "aeiouAEIOU"
    let contador = 0
    for (let i = 0; i <= cadena.length - 1; i++) {
        if (vocales.includes(cadena[i])) {
            contador++
        }
    }
    return contador
}
console.log(Vocales("Yannior"))
// 4. Crea una función que reciba un array de strings y devuelva un nuevo array con las strings en mayúsculas

// 5. Crea una función que reciba un número y devuelva true si es primo, y false en caso contrario

// 6. Crea una función que reciba dos arrays y devuelva un nuevo array que contenga los elementos comunes entre ambos

// 7. Crea una función que reciba un array de números y devuelva la suma de todos los números pares

// 8. Crea una función que reciba un array de números y devuelva un nuevo array con cada número elevado al cuadrado

// 9. Crea una función que reciba una cadena de texto y devuelva la misma cadena con las palabras en orden inverso

// 10. Crea una función que calcule el factorial de un número dado