const seccionFinal = document.querySelector(".seccion-final");
const pajaro = document.querySelector("#pajaro-volando");

function moverPajaro() {

    if (!seccionFinal || !pajaro) {
        return;
    }

    const rect = seccionFinal.getBoundingClientRect();

    const altoVentana = window.innerHeight;

    /*
        progreso:

        0 = acaba de entrar la sección
        1 = estamos terminando la sección
    */

    const progreso =
        (altoVentana - rect.top) /
        (altoVentana + rect.height);

    /*
        Evitamos valores menores que 0
        o mayores que 1
    */

    const progresoLimitado = Math.min(
        Math.max(progreso, 0),
        1
    );


    /*
        Recorrido horizontal disponible
    */

    const anchoPantalla = window.innerWidth;

    const recorrido =
        anchoPantalla + 250;


    /*
        Posición horizontal
    */

    const posicionX =
        progresoLimitado * recorrido;


    pajaro.style.transform =
        `translateX(${posicionX}px)`;
}


window.addEventListener(
    "scroll",
    moverPajaro
);

window.addEventListener(
    "resize",
    moverPajaro
);


/* Ejecutarlo una vez al cargar */

moverPajaro();