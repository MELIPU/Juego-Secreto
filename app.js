/* let titulo = document.querySelector("h1"); elemento
titulo.innerHTML = "Juego del amigo secreto"
let parrafo = document.querySelector("p"); texto
parrafo.innerHTML = "Indica un número del 1 al 10";*/
//function encapsula una accion
// se modifica para mejor entendimiento
let listaNumerosSorteados = [];
let numeroMaximo = 10;
let numeroSecreto = generarNumeroSecreto();
let intentos = 0;


function asignarTextoElemento(elemento, texto) {
    let elementoHTML = document.querySelector(elemento);
    elementoHTML.innerHTML = texto;
    return;
}
function verificarIntento() {
    let numeroDeUsuario = parseInt(document.getElementById("valorUsuario").value);
   /*console.log(typeof(numeroDeUsuario));
    console.log(numeroDeUsuario)
    console.log(typeof(numeroSecreto));
   console.log(numeroSecreto)
   console.log(numeroDeUsuario === numeroSecreto);*/
   if (numeroDeUsuario === numeroSecreto) {
    asignarTextoElemento("p",`Acertaste el número en ${intentos} ${(intentos === 1) ? "vez" : "veces"}`)
    document.getElementById("reiniciar").removeAttribute("disabled");
   } else {
        // El usuario no acerto
        if (numeroDeUsuario > numeroSecreto){
            asignarTextoElemento("p","El número secreto es menor");
        } else {
            asignarTextoElemento("p","El número secreto es mayor");
        }
        intentos++;
        limpiarCaja();
   }
    return;
}
function limpiarCaja () {
    document.querySelector("#valorUsuario").value = "";
   // valorCaja.value ="";
}
function generarNumeroSecreto() {
    //let numeroSecreto =Math.floor(Math.random()*10)+1;
    // return Math.floor(Math.random()*10)+1; devuelve aletoriamente entre 1 y 10 
    let numeroGenerado = Math.floor(Math.random()*numeroMaximo)+1;
    console.log(numeroGenerado);
    console.log(listaNumerosSorteados);
    if (listaNumerosSorteados.length == numeroMaximo) {
        asignarTextoElemento("p","Ya se sorteron todos los numeros posibles");
    } else {
        // si el numero generado esta incluido en la lista
        if (listaNumerosSorteados.includes(numeroGenerado)) {
        return generarNumeroSecreto();
        } else {
        listaNumerosSorteados.push(numeroGenerado);
        return numeroGenerado;
        }
    }
}

function condicionesIniciales() {
    asignarTextoElemento("h1","Juego del amigo secreto");
    asignarTextoElemento("p",`Indica un número del 1 al ${numeroMaximo}`);
    numeroSecreto = generarNumeroSecreto();
    intentos = 1;
    console.log(numeroSecreto);
}
function reiniciarJuego() {
    //limpiar caja
    limpiarCaja();
    // indicar mensaje de intervalo de numeros 
    // generar numero aleatorio 
    // inicializar el numero de intentos
    condicionesIniciales();
    // desashabilitar el boton de nuevo juego
    document.querySelector("#reiniciar").setAttribute("disabled","true");
}
condicionesIniciales();