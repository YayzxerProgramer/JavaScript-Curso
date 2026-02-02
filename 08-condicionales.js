// if, else if, else

// if (si)

let edad = 19

if (edad > 18) {
    //Bloque de codigo que se ejecuta si la condicion es verdadera, en este caso mayor de 18
    console.log("Eres mayor de edad, bienvenido.")
}

// else(si no)
if (edad > 18) {
    console.log("Eres mayor de edad")
}
else {
    console.log("Eres menor de edad")
}

// else if (si no, si)
edad = 51
if (edad > 18 && edad < 50) {
    console.log("Eres mayor de edad crack")
}
else if (edad > 50) {
    console.log("La fiesta es solo para jovenes")
    edad = 19
}
else {
    console.log("No tienes la edad para entrar")
}


// Operador ternario
// Condicion ? "si se cumple la condicion aqui" : "si no aqui"
let condicion = edad > 18 ? "Puedes entrar" : "No puedes entrar"
console.log(condicion)

// Switch
let dia = 6
let diaSemana

switch (dia) {
    case 1:
        diaSemana = "Lunes"
        break
    case 2:
        diaSemana = "Martes"
        break
    case 3:
        diaSemana = "Miercoles"
        break
    case 4:
        diaSemana = "Jueves"
        break
    case 5:
        diaSemana = "Viernes"
        break
    case 6:
        diaSemana = "Sabado"
        break
    case 7:
        diaSemana = 'Domingo'
    default:
        diaSemana = 'Digita un dia valido'
        break
}

console.log(`Hoy es ${diaSemana}`)




