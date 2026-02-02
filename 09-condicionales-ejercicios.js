/*
Clase 24 - Ejercicios: Condicionales
Vídeo: https://youtu.be/1glVfFxj8a4?t=8652
*/

// if/else/else if/ternaria

// 1. Imprime por consola tu nombre si una variable toma su valor
let userName = "Yayzxer"
if (userName == "Yayzxer") {
    console.log("Tu nombre es Yayzxer")
}
// 2. Imprime por consola un mensaje si el usuario y contraseña concide con unos establecidos
let pass = "Yay123"

if (userName == "Yayzxer" && pass == "Yay123") {
    console.log("Bienvenido Yayzxer")
}
else {
    console.log("Wrong Username and Password")
}
// 3. Verifica si un número es positivo, negativo o cero e imprime un mensaje
let num = -1

if (num <= 0) {
    console.log("El valor no puede ser negativo ni cero")
}
else {
    console.log("Tu numero es positivo")
}
// 4. Verifica si una persona puede votar o no (mayor o igual a 18) e indica cuántos años le faltan
let years = 18
if (years >= 18) {
    console.log("Puedes votar")
}
else {
    console.log("Eres menor de edad no puedes votar")
}
// 5. Usa el operador ternario para asignar el valor "adulto" o "menor" a una variable
//    dependiendo de la edad 

let estado = years >= 18 ? "Adulto" : "Menor"
console.log(estado)
// 6. Muestra en que estación del año nos encontramos dependiendo del valor de una variable "mes"
let month = "Enero"

switch (month.toLowerCase()) {
    case "enero":
    case "febrero":
    case "diciembre":
        console.log("Estamos en invierno")
        break
    case "marzo":
    case "abril":
    case "mayo":
        console.log("Estamos en primavera")
        break
    case "junio":
    case "julio":
    case "agosto":
        console.log("Estamos en verano")
        break
    case "septiembre":
    case "octubre":
    case "noviembre":
        console.log("Estamos en primavera")
        break
    default:
        console.log("Ingresa un mes valido")
}
// 7. Muestra el número de días que tiene un mes dependiendo de la variable del ejercicio anterior

let days30 = ["abril", "junio", "septiembre", "noviembre"]
let day31 = ["enero", "marzo", "mayo", "julio", "agosto", "octubre", "diciembre"]
if (days30.includes(month.toLowerCase())) {
    console.log("El mes tiene 30 dias")
}
else if (day31.includes(month.toLowerCase())) {
    console.log("El mes tiene 31 dias")
}
else if (month.toLowerCase() == "febrero") {
    console.log("Tu mes es un año especial")
}
else {
    console.log("Mes no valido")
}
// switch
// 8. Usa un switch para imprimir un mensaje de saludo diferente dependiendo del idioma
let selectLenguaje = "Spanish"

switch (selectLenguaje) {
    case "Spanish":
        console.log("Bienvenido")
        break
    case "English":
        console.log("Welcome")
        break
    default:
        console.log("Dijita un idioma valido")
        break
}