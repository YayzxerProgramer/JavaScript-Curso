//Arrays 


//Declaracion

let array = []
let array2 = new Array()

console.log(array)
console.log(array2)

//Inicializacion

array = [3]

array2 = new Array(3)//Reserva espacios, esperando un dato

console.log(array)
console.log(array2)

array = [1, 2, 3, 4]
array = new Array(1, 2, 3, 4)

console.log(array)
console.log(array2)

array = ["Yannior", "Yustin", "Chang", "Frank", 19, true]
array2 = new Array("Yannior", "Yustin", "Chang", "Frank", 19, true)

console.log(array)
console.log(array2)

array = new Array(3)
array[0] = "Yannior"
array[1] = "Yustin"
array[2] = "Chang"

console.log(array)

//metodos comunes

array = []

//push (agrega elementso al final del array) 
//pop (elimina el ultimo elemento del array)

array.push("Yannior")
array.push("Chang")
array.push("Yustin")
array.push(20)

console.log(array)

console.log(array.pop())//elimina el ultimo elemento y lo muestra en consola
array.pop()

console.log(array)

//shift (elimina el primer elemento del array) y 
// unshift (agrega elementos al inicio del array, ya sea uno o mas)

array.unshift("No papi")
console.log(array)

//length (muestra la cantidad de elementos en la array (de vuelve un numero que se puede utilizar en operaciones))
console.log(array.length)

//clear (elimina todos los elementos de la array)

array = []
console.log(array)

//slice
array = ["Yannior", "Yustin", "Chang", "Frank"]

let newArray = array.slice(1, 3)// corta el array desde el indice 1 hasta el 3 sin incluirlo

console.log(array)
console.log(newArray)

//splice

array.splice(1,2)//elimina el indice 1,2

console.log(array)

array = ["Yannior", "Yustin", "Chang", "Frank"]

array.splice(1,2, "Nuevo")
console.log(array)