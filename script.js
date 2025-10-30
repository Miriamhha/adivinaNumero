
const numeroIngresado= document.getElementById('number-input');
const adivinarBtn = document.getElementById('adivinar-btn');
const resetBtn = document.getElementById('reset-btn');
const parrafo = document.getElementById('resultado');

let numeroAleatorio;
function generarNuevoNumero(){
    numeroAleatorio = Math.round(Math.random()*50);
}

function comprobarIntento(){
    const intentoUser = numeroIngresado.value;
    console.log(intentoUser);
    const intentoNumero = parseInt(intentoUser);
    if(intentoNumero === numeroAleatorio){
        parrafo.textContent = 'Feliciades';
          parrafo.style.color ='green';
        adivinarBtn.disabled = true;
    }
    else if (intentoNumero > numeroAleatorio){
        parrafo.textContent = 'El número ingresado es mayor. Intenta de nuevo';
        parrafo.style.color ='blue';
        adivinarBtn.disabled = true;
    }
    else {
        parrafo.textContent = 'El número es menor.Intenta de nuevo';
          parrafo.style.color ='red';
        adivinarBtn.disabled = true;
    }
}

function reiniciarJuego(){
    generarNuevoNumero();

    parrafo.textContent = 'Ingresa un número';
    parrafo.style.color = 'black';
    numeroIngresado.value = '';
    adivinarBtn.disabled = false;
    numeroIngresado.focus();
}
//Asignamos funciones a los botones
adivinarBtn.addEventListener('click', comprobarIntento);
resetBtn.addEventListener('click', reiniciarJuego);
//Inicializamos
generarNuevoNumero();
numeroIngresado.focus();

