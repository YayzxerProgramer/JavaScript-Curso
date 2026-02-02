//Declaracion

//set 

let set= new Set()
//let noSet = {}

console.log(set)

//Inicializacion

set = new Set(["Yannior", "Yustin", "Chang"])
console.log(set)

//metodos comunes

// add y delete

set.add("Frank")

console.log(set)

set.delete("Yustin") 
console.log(set)

console.log(set.delete("Yannior"))
console.log(set)

//has
console.log(set.has("Chang"))

//size
console.log(set.size)

//convirtiendo set a array
array= Array.from(set)
console.log(array)

//convirtiendo array a set
set= new Set(array)
console.log(set)

//No permite datos repetidos
set = new Set(["Yannior", "Yustin", "Chang", "Frank"])
set.add("Yannior")
set.add("yannior")
console.log(set)


