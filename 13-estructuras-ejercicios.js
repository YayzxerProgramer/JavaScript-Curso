/*
Clase 28 - Ejercicios: Estructuras
Vídeo: https://youtu.be/1glVfFxj8a4?t=11451
*/

// 1. Crea un array que almacene cinco animales
let array = ["Vaca", "Perro", "Gato", "Pollo", "Yo"]
// 2. Añade dos más. Uno al principio y otro al final
array.push("Cerdo")
array.unshift("Burro")
console.log(array)
// 3. Elimina el que se encuentra en tercera posición
array.splice(2, 1)
console.log(array)
// 4. Crea un set que almacene cinco libros
let set = new Set(["Multiverso", "Utopia", "Lujuria", "Deseo", "Aprende Python"])
// 5. Añade dos más. Uno de ellos repetido
set.add("Soledad")
set.add("Multiverso")
// 6. Elimina uno concreto a tu elección
set.delete("Aprende Python")
// 7. Crea un mapa que asocie el número del mes a su nombre
let map = new Map([
    ["Enero", 1],
    ["Febrero", 2],
    ["Marzo", 3],
    ["Abril", 4],
    ["Julio", 5]
])
// 8. Comprueba si el mes número 5 existe en el map e imprime su valor
console.log(map.has("Julio"))
console.log(map.get("Julio"))
// 9. Añade al mapa una clave con un array que almacene los meses de verano
map.set("Estaciones", ["Verano", "Invierno", "Otono", "Primavera"])
console.log(map)
// 10. Crea un Array, transfórmalo a un Set y almacénalo en un Map
let array1 = ["Verano", "Invierno", "Otono", "Primavera"]
let set1 = new Set(array1)
let map1 = new Map([["Set", set1]])
console.log(map1)