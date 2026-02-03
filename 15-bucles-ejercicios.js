/*
Clase 30 - Ejercicios: Bucles
Vídeo: https://youtu.be/1glVfFxj8a4?t=12732
*/

// NOTA: Explora diferentes sintaxis de bucles para resolver los ejercicios

// 1. Crea un bucle que imprima los números del 1 al 20
for (let i = 0; i <= 20; i++) {
    console.log(`Hola ${i}`)
}
// 2. Crea un bucle que sume todos los números del 1 al 100 y muestre el resultado
let suma = 0
for (let i = 0; i <= 100; i++) {
    suma += i
}
console.log(`Suma ${suma}`)

// 3. Crea un bucle que imprima todos los números pares entre 1 y 50
for (let i = 0; i <= 50; i++) {
    if (i % 2 == 0) {
        console.log(i)
    }
}
// 4. Dado un array de nombres, usa un bucle para imprimir cada nombre en la consola
let array = ["Yannior", "Luis", "Chang", "Holmert"]

for (let valor of array) {
    console.log(`Tu nombre es ${valor}`)
}
// 5. Escribe un bucle que cuente el número de vocales en una cadena de texto
let cadena = "String"
let vocales = "aeiouAEIOU"
let contador = 0
for (let i = 0; i <= cadena.length - 1; i++) {
    if (cadena.includes(vocales[i])) {
        contador++
    }
}

console.log(`El numero de vocales es ${contador}`)
// 6. Dado un array de números, usa un bucle para multiplicar todos los números y mostrar el producto
let numeros = [2, 6, 7, 4, 3, 12, 54, 4]
let multiplicacion = 1

for (let i = 0; i <= numeros.length - 1; i++) {
    multiplicacion *= numeros[i]
}

console.log(`El valor total es ${multiplicacion}`)

// 7. Escribe un bucle que imprima la tabla de multiplicar del 5

for (let i = 1; i <= 10; i++) {
    console.log(`5x${i} = ${5 * i}`)
}
// 8. Usa un bucle para invertir una cadena de texto

let text = "El chang lo chupa"
let txet = ""

for (let i = text.length -1 ; i >= 0; i--) {
    txet += text[i]
}

console.log(txet)
// 9. Usa un bucle para generar los primeros 10 números de la secuencia de Fibonacci
// qle flojera
// 10. Dado un array de números, usa un bucle para crear un nuevo array que contenga solo los números mayores a 10
