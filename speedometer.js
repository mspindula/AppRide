const speedElement = document.querySelector("#speed");
const startBtn = document.querySelector("#start");
const stopBtn = document.querySelector("#stop");
const timeElement = document.querySelector("#time");

let watchID = null;
let currentRide = null;
let timerID = null;
let timerStart = null;


/* =====================================================
   CRONÔMETRO
===================================================== */

function updateTimer() {

    if (!timerStart || !timeElement) {
        return;
    }

    const elapsed =
        Date.now() - timerStart;

    const totalCentiseconds =
        Math.floor(elapsed / 10);

    const minutes =
        Math.floor(totalCentiseconds / 6000);

    const seconds =
        Math.floor(
            (totalCentiseconds % 6000) / 100
        );

    const centiseconds =
        totalCentiseconds % 100;

    timeElement.innerText =
        `${String(minutes).padStart(2, "0")}:` +
        `${String(seconds).padStart(2, "0")}.` +
        `${String(centiseconds).padStart(2, "0")}`;
}


/* =====================================================
   INICIAR
===================================================== */

startBtn.addEventListener("click", () => {

    if (watchID) {
        return;
    }


    /* CRIA CORRIDA */

    currentRide =
        createNewRide();


    /* INICIA CRONÔMETRO */

    timerStart =
        Date.now();


    updateTimer();


    timerID =
        setInterval(
            updateTimer,
            10
        );


    /* =================================================
       GPS
    ================================================= */

    function handleSuccess(position) {

        addPosition(
            currentRide,
            position
        );

        console.log(position);


        /* VELOCIDADE */

        speedElement.innerText =
            position.coords.speed != null
                ? (
                    position.coords.speed * 3.6
                ).toFixed(1)
                : "0.0";

    }


    function handleError(error) {

        console.log(
            "Erro GPS:",
            error.message
        );

    }


    const options = {
        enableHighAccuracy: true
    };


    watchID =
        navigator.geolocation.watchPosition(
            handleSuccess,
            handleError,
            options
        );


    /* BOTÕES */

    startBtn.classList.add(
        "d-none"
    );

    stopBtn.classList.remove(
        "d-none"
    );

});


/* =====================================================
   PARAR
===================================================== */

stopBtn.addEventListener("click", () => {

    if (!watchID) {
        return;
    }


    /* PARA GPS */

    navigator.geolocation.clearWatch(
        watchID
    );

    watchID = null;


    /* PARA CRONÔMETRO */

    if (timerID) {

        clearInterval(
            timerID
        );

        timerID = null;

    }


    /* SALVA FINAL */

    updateStopTime(
        currentRide
    );


    /* LIMPA */

    currentRide = null;
    timerStart = null;


    /* BOTÕES */

    startBtn.classList.remove(
        "d-none"
    );

    stopBtn.classList.add(
        "d-none"
    );


    /* VOLTA PARA HISTÓRICO */

    window.location.href =
        "./";

});