
// Funciones

// Simple

function func() {
    console.log("¡Hola, función!")
}

for (let i = 0; i < 5; i++) {
    func()
}

// Con parámetros

function funconparams(name) {
    console.log(`¡Hola, ${name}!`)
}

funconparams("Yannior")
funconparams("Yayzxer")

// Funciones anónimas

const func2 = function (name) {
    console.log(`¡Hola, ${name}!`)
}

func2("Yayzxer")

// Arrow functions

const myFunc3 = (name) => {
    console.log(`¡Hola, ${name}!`)
}

const myFunc4 = (name) => console.log(`¡Hola, ${name}!`)

myFunc3("Yayzxer")
myFunc4("Yannior")

// Parámetros

function suma(a, b) {
    console.log(a + b)
}

suma(5, 10)
suma(5)
suma()

function defaultSuma(a = 0, b = 0) {
    console.log(a + b)
}

// Por defecto

defaultSuma()
defaultSuma(5)
defaultSuma(5, 10)
defaultSuma(undefined, 5)

// Retorno de valores

function mult(a, b) {
    return a * b
}

let resultado = mult(5, 10)
console.log(resultado)

// Funciones anidadas

function externo() {
    console.log("Función externa")
    function interno() {
        console.log("Función interna")
    }
    interno()
}

externo()
// intern() Error: fuera del scope

// Funciones de orden superior

function funSuperior(func, param) {
    func(param)
}

funSuperior(myFunc4, "función de orden superior")

// forEach

const myArray = [1, 2, 3, 4]

const mySet = new Set(["Yannior", "Tapias", "Yayzxer", 18, true, "yanniortapias@hotmail.com"])

const myMap = new Map([
    ["name", "Yannior"],
    ["email", "yanniortapias@hotmail.com"],
    ["age", 19]
])

myArray.forEach(function (valor) {
    console.log(valor)
})

myArray.forEach((valor) => console.log(valor))

mySet.forEach((valor) => console.log(valor))

myMap.forEach((valor) => console.log(valor))