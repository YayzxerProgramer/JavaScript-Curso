// loops o bucles

// fo
for(let i = 0; i <= 5; i++) {
    console.log(`Hola ${i}`)
}

const numeros = [1,2,3,4,5]

for (let i = 0; i <= numeros.length-1; i++) {
    console.log(`El numero es: ${i}`)
}

//while 
let i = 0

while(i < 5) {
    console.log(`Hola ${i}`)
    i++
}

//Bucle infinito
/* while(true){

}
 */

let a = 6

do {
    console.log(`Hola ${a}`)
    a++
} while(a < 5)


const array = [1, 2, 3, 4]

const set = new Set(["Yannior", "Tapias", "Yayzxer", 19, true, "yanniortapias@hotmail.com"])

const map = new Map([
    ["name", "Yannior"],
    ["email", "yanniortapias@hotmail.com"],
    ["age", 19]
])

const string = "El animal soy yo"

for (let valor of array) {
    console.log(valor)
}

for (let valor of set) {
    console.log(valor)
}

for (let valor of map) {
    console.log(valor)
}

for (let valor of string) {
    console.log(valor)
}

// break y continue

for (let i = 0; i < 10; i++) {
    if (i == 5) {
        continue
    } else if (i == 7) {
        break
    }
    console.log(`Hola ${i}`)
}