let numeroSecreto = 0;
let intentos = 0;
let numerosSorteados = [];
let numeroMax = 10;

function asignarTextoEl(elemento, texto) {
    let elementoHTML = document.querySelector(elemento);
elementoHTML.innerHTML = texto;
return;
}

function verificarIntento() {
   let numeroUsuario = parseInt(document.getElementById("valorUsuario").value);

    if (numeroUsuario === numeroSecreto) {
        asignarTextoEl("p",`Acertaste en ${intentos} ${(intentos === 1) ? 'vez' : 'veces'}`);
        document.getElementById('reiniciar').removeAttribute('disabled');
    } else {
        //El usuario no acertó
        if (numeroUsuario > numeroSecreto) {
           asignarTextoEl("p","El número es menor");
    } else {
            asignarTextoEl("p","El número es mayor");
    } 
    intentos++;
    limpiarCampo();
}
    return;
}

function limpiarCampo() {
    document.getElementById('valorUsuario').value = ' ';
}

function generarNumSecreto() {
    let numeroGenerado = Math.floor(Math.random()*numeroMax)+1;
    //Si ya sorteamos todos los numeros...
    if (numerosSorteados.length == numeroMax) {
        asignarTextoEl("p", "Ya se sortearon todos los numeros posibles");
    } else {
        //Si el numero generado está incluido en la lista...
        if (numerosSorteados.includes(numeroGenerado)) {
            return generarNumSecreto();
        } else {
            numerosSorteados.push(numeroGenerado);
            return numeroGenerado;
        }
    }
}

function condicionesDeInicio() {
    asignarTextoEl("h1","Juegos del número secreto");
    asignarTextoEl("p",`Indica un número del 1 al ${numeroMax}`);
    numeroSecreto = generarNumSecreto();
    intentos = 1;
}

function nuevoJuego() {
    //1.LIMPIAR LA CAJA
    limpiarCampo();
    //2.INDICAR MSJ INTERVALO DE NUMEROS
    //3.GENERAR EL NUM SECRETO
    //4.INICIALIZAR NUMERO DE INTENTOS
     condicionesDeInicio();
    //DESABILITAR BOTON DE NUEVO JUEGO
    document.querySelector('#reiniciar').setAttribute('disabled', 'true');

}

condicionesDeInicio();