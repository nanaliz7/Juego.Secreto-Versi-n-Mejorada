let nuemeroSecreto = 0; 
let intentos = 0;
let listaNumerosSorteados = [];
let numeroMaximo = 10;

console.log(nuemeroSecreto);

function asignarTextoElemento(elemento, texto){
    let elementoHTML = document.querySelector(elemento);
    elementoHTML.innerHTML = texto;
    return;
}

function verificarIntento(){
    let numeroDeUsuario = parseInt(document.getElementById("valorUsuario").value);
    
    if (numeroDeUsuario === nuemeroSecreto){
        asignarTextoElemento("p",`Acertaste el número en ${intentos} ${(intentos ===1) ? "vez" : "veces"}`);
        document.getElementById("reiniciar").removeAttribute("disabled");
    }else{
        //El usuario no acertó
       if(numeroDeUsuario > nuemeroSecreto) {
        asignarTextoElemento("p","El número secreto es menor");
       }else{
        asignarTextoElemento("p","El número secreto es mayor");
       }
       intentos++;
       limpiarCaja();
    }
    return;
}

function limpiarCaja(){
    document.querySelector("#valorUsuario").value = "";
}

function generarNumeroSecreto() {
    let numeroGenerado = Math.floor(Math.random()*numeroMaximo)+1;
    
    console.log(numeroGenerado);
    console.log(listaNumerosSorteados);
    //si ya sorteamos todos los números 
    if(listaNumerosSorteados.length == numeroMaximo) {
        asignarTextoElemento("p","Ya se sortearon todos los números posibles");
    }else{
    // si el número generado esta incluido en la lista
        if (listaNumerosSorteados.includes(numeroGenerado)){
            return generarNumeroSecreto();
        }else{
            listaNumerosSorteados.push(numeroGenerado);
            return numeroGenerado;
        }
    }  
}
function condicionesIniciales(){
  asignarTextoElemento("h1", "Juego del amigo secreto");
  asignarTextoElemento("p", `Indica un número del 1 al ${numeroMaximo}`); 
  nuemeroSecreto = generarNumeroSecreto(); 
  intentos = 1;
}

function reiniciarJuego(){
    //Limpiar caja
    limpiarCaja();
    //Indicar mensaje de intevalo de números 
    //Generar número aleatorio 
    //Inicializar el número de intentos 
    condicionesIniciales();
    //Deshabilitar el botón de nuevo juego
    document.querySelector("#reiniciar").setAttribute("disabled","true");

}

condicionesIniciales();

