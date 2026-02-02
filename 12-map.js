// map

//Declaracion

let map = new Map()

// Inicializacion 

map = new Map([
    ["nombre", "Yannior"],
    ["email", "yanniortapias@hotmail.com"],
    ["edad", 19]
])



//set

map.set("apodo", "Yayzxer")
console.log(map)
map.set("nombre", "Yannior Tapias")
console.log(map)


//get
console.log(map.get("apodo")) //obetener un dato dependiendo la key


//has
console.log(map.has("edad")) // comprobar si existe la key


//delete
//map.delete("apodo") //eliminar una key y el valor

//clear
/* map.clear */ //borrar todo el mapa

//devuelve todas las llaves del mapa
console.log(map.keys())

//devuelve todos los valores del mapa
console.log(map.values()) 

//devuelve el mapa con los valores y las keys
console.log(map.entries())

//devuelve el tamano del mapa
console.log(map.size)

