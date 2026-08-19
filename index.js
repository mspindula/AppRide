const rideListElement = document.querySelector("#rideList");
const emptyState = document.querySelector("#emptyState");


/* =========================================================
   ABRIR CORRIDA
   ========================================================= */

function openRide(rideId) {

    console.log("CLIQUE NA CORRIDA");
    console.log("ID:", rideId);

    window.location.assign(
        `detail.html?id=${encodeURIComponent(rideId)}`
    );
}


/* =========================================================
   CARREGAR CORRIDAS
   ========================================================= */

async function loadRides() {

    console.log("Carregando histórico...");

    const allRides = getAllRides();

    console.log("Corridas retornadas:", allRides);


    if (
        !allRides ||
        allRides.length === 0
    ) {

        if (emptyState) {
            emptyState.style.display = "block";
        }

        return;
    }


    if (emptyState) {
        emptyState.style.display = "none";
    }


    /* =====================================================
       LISTA
       ===================================================== */

    for (const [id, value] of allRides) {

        let ride;

        try {

            ride = JSON.parse(value);

        } catch {

            console.log(
                "Ignorando item que não é corrida:",
                id
            );

            continue;
        }


        /* =================================================
           VERIFICA SE É CORRIDA
           ================================================= */

        if (
            !ride ||
            !Array.isArray(ride.data) ||
            ride.data.length === 0
        ) {

            console.log(
                "Ignorando item inválido:",
                id
            );

            continue;
        }


        ride.id = id;


        console.log(
            "Adicionando corrida:",
            ride.id
        );


        /* =================================================
           ITEM
           ================================================= */

        const itemElement =
            document.createElement("li");


        itemElement.id =
            `ride-${ride.id}`;


        itemElement.className =
            "d-flex align-items-center justify-content-between gap-3";


        /* =================================================
           CURSOR
           ================================================= */

        itemElement.style.cursor =
            "pointer";
        itemElement.style.pointerEvents = "auto";

        /* =================================================
           CLIQUE
           ================================================= */

        itemElement.addEventListener("click", function () {

    console.log("CLICK DETECTADO:", ride.id);

    openRide(ride.id);

});

itemElement.style.position = "relative";
itemElement.style.zIndex = "10";
itemElement.style.cursor = "pointer";
        /* =================================================
           MAPA
           ================================================= */

        const mapID =
            `map-${ride.id}`;


        const mapElement =
            document.createElement("div");


        mapElement.id =
            mapID;


        mapElement.style.width =
            "110px";


        mapElement.style.height =
            "100px";


        mapElement.className =
            "rounded-4";


        /* =================================================
           INFORMAÇÕES
           ================================================= */

        const dataElement =
            document.createElement("div");


        dataElement.className =
            "flex-fill d-flex flex-column";


        /* =================================================
           CIDADE
           ================================================= */

        const cityDiv =
            document.createElement("div");


        cityDiv.className =
            "text-primary mb-2";


        cityDiv.innerText =
            "Localização...";


        /* =================================================
           VELOCIDADE
           ================================================= */

        const maxSpeedDiv =
            document.createElement("div");


        maxSpeedDiv.className =
            "h5";


        maxSpeedDiv.innerText =
            `Velocidade máxima: ${getMaxSpeed(ride.data)} Km/h`;


        /* =================================================
           DISTÂNCIA
           ================================================= */

        const distanceDiv =
            document.createElement("div");


        distanceDiv.innerText =
            `Distância: ${getDistance(ride.data)}`;


        /* =================================================
           DURAÇÃO
           ================================================= */

        const durationDiv =
            document.createElement("div");


        durationDiv.innerText =
            `Duração: ${getDuration(ride)} segundos`;


        /* =================================================
           DATA
           ================================================= */

        const dateDiv =
            document.createElement("div");


        dateDiv.className =
            "text-secondary mt-2";


        dateDiv.innerText =
            getStartDate(ride);


        /* =================================================
           MONTA INFORMAÇÕES
           ================================================= */

        dataElement.appendChild(
            cityDiv
        );

        dataElement.appendChild(
            maxSpeedDiv
        );

        dataElement.appendChild(
            distanceDiv
        );

        dataElement.appendChild(
            durationDiv
        );

        dataElement.appendChild(
            dateDiv
        );


        /* =================================================
           MONTA ITEM
           ================================================= */

        itemElement.appendChild(
            mapElement
        );

        itemElement.appendChild(
            dataElement
        );


        /* =================================================
           ADICIONA NA LISTA
           ================================================= */

        rideListElement.appendChild(
            itemElement
        );


        /* =================================================
           LOCALIZAÇÃO
           ================================================= */

        try {

            const location =
                await getLocationData(
                    ride.data[0].latitude,
                    ride.data[0].longitude
                );


            if (location) {

                cityDiv.innerText =
                    `${location.city} - ${location.countryCode}`;

            }

        } catch (error) {

            console.error(
                "Erro localização:",
                error
            );

            cityDiv.innerText =
                "Localização indisponível";

        }


        /* =================================================
           MAPA
           ================================================= */

        if (
            typeof L !== "undefined"
        ) {

            const map =
                L.map(
                    mapID,
                    {
                        attributionControl: false,

                        zoomControl: false,

                        scrollWheelZoom: false,

                        dragging: false,

                        doubleClickZoom: false,

                        touchZoom: false
                    }
                );


            map.setView(
                [
                    ride.data[0].latitude,
                    ride.data[0].longitude
                ],
                13
            );


            L.tileLayer(
                "https://tile.openstreetmap.org/{z}/{x}/{y}.png"
            ).addTo(map);


            L.marker(
                [
                    ride.data[0].latitude,
                    ride.data[0].longitude
                ]
            ).addTo(map);


            setTimeout(
                () => map.invalidateSize(),
                100
            );

        }

    }

}


/* =========================================================
   INICIAR
   ========================================================= */

loadRides();