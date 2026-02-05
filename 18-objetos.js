// Inicializacion 

let persona = {
    name: "Yannior",
    edad: 18,
    alias: "Yayzxer"
}

// Acceso a propiedades 

console.log(persona)


//Notacion punto
console.log(persona.name)


//Notacion de corchetes
console.log(persona["name"])


//Modificar propiedades
persona.name = "Yannior Tapias"

//Eliminar propiedades

delete persona.edad

console.log(persona)


persona.email = "yanniortapias@hotmail.com"

console.log(persona)

//Metodos (Funciones)

let persona2 = {
    name: "Hillary",
    edad: 18,
    alias: "Mi Cristalito",
    caminar: function caminar() {
        console.log("Hillary esta caminando")
    }
}

persona2.caminar()

//Anidacion de Objetos

let persona3 = {
    name: "Jaime Chang",
    edad: 18,
    alias: "El animal del backend",
    caminar: function caminar() {
        console.log("Chang esta caminando")
    },
    trabajo: {
        nombre: "EasySoft",
        locacion: "Cuatro Vientas",
        cargo: "Chotaaaa"
    },
    trabajar: function accion() {
        console.log(`Chang esta en ${persona3.trabajo.nombre}`)
    }
}

persona3.trabajar()



//Diferencias 
console.log(persona == persona3)
console.log(persona === persona3)

//Recorrer el objeto
for (let valor in persona3) {
    console.log(valor + ":" + [valor])
}

// Funciones como objetos 

function Persona(name, age) {
    this.name = name
    this.age = age
}

let persona5 = new Persona("Yannior", 18)

console.log(typeof persona5)