document.addEventListener("DOMContentLoaded", async () => {

    console.log("DETAIL CARREGADO");

    /* =====================================================
       ID DA CORRIDA
    ===================================================== */

    const params = new URLSearchParams(
        window.location.search
    );

    const rideID = params.get("id");

    console.log("ID recebido:", rideID);


    if (!rideID) {

        console.error("ID da corrida não encontrado.");

        window.location.href = "./index.html";

        return;
    }


    /* =====================================================
       BUSCAR CORRIDA
    ===================================================== */

    const ride = getRideRecord(rideID);

    console.log("Corrida encontrada:", ride);


    if (!ride) {

        console.error(
            "Corrida não encontrada:",
            rideID
        );

        alert("Corrida não encontrada.");

        window.location.href = "./index.html";

        return;
    }


    /* =====================================================
       VALIDAR DADOS
    ===================================================== */

    if (
        !ride.data ||
        !Array.isArray(ride.data) ||
        ride.data.length === 0
    ) {

        console.error("Corrida sem posições.");

        return;
    }


    /* =====================================================
       ELEMENTOS
    ===================================================== */

    const dataElement =
        document.querySelector("#data");

    const mapElement =
        document.querySelector("#mapDetail");


    if (!dataElement) {

        console.error(
            "Elemento #data não encontrado."
        );

        return;
    }


    if (!mapElement) {

        console.error(
            "Elemento #mapDetail não encontrado."
        );

        return;
    }


    /* =====================================================
       PRIMEIRA POSIÇÃO
    ===================================================== */

    const firstPosition =
        ride.data[0];


    /* =====================================================
       INFORMAÇÕES
    ===================================================== */

    const infoContainer =
        document.createElement("div");

    infoContainer.className =
        "detail-info";


    /* LOCALIZAÇÃO */

    const cityDiv =
        document.createElement("div");

    cityDiv.className =
        "text-primary mb-2";

    cityDiv.innerText =
        "Localização...";


    /* VELOCIDADE */

    const maxSpeedDiv =
        document.createElement("div");

    maxSpeedDiv.className =
        "h5";

    maxSpeedDiv.innerText =
        `Velocidade máxima: ${getMaxSpeed(ride.data)} Km/h`;


    /* DISTÂNCIA */

    const distanceDiv =
        document.createElement("div");

    distanceDiv.innerText =
        `Distância: ${getDistance(ride.data)} km`;


    /* DURAÇÃO */

    const durationDiv =
        document.createElement("div");

    durationDiv.innerText =
        `Duração: ${getDuration(ride)}`;


    /* DATA */

    const dateDiv =
        document.createElement("div");

    dateDiv.className =
        "text-secondary mt-2";

    dateDiv.innerText =
        getStartDate(ride);


    /* =====================================================
       ADICIONAR INFORMAÇÕES
    ===================================================== */

    infoContainer.appendChild(cityDiv);
    infoContainer.appendChild(maxSpeedDiv);
    infoContainer.appendChild(distanceDiv);
    infoContainer.appendChild(durationDiv);
    infoContainer.appendChild(dateDiv);

    dataElement.innerHTML = "";

    dataElement.appendChild(
        infoContainer
    );


    /* =====================================================
       LOCALIZAÇÃO
    ===================================================== */

    try {

        const location =
            await getLocationData(
                firstPosition.latitude,
                firstPosition.longitude
            );

        if (location) {

            cityDiv.innerText =
                `${location.city} - ${location.countryCode}`;

        }

    } catch (error) {

        console.error(
            "Erro ao buscar localização:",
            error
        );

        cityDiv.innerText =
            "Localização indisponível";

    }


    /* =====================================================
       MAPA
    ===================================================== */

    const map =
        L.map("mapDetail", {

            attributionControl: true,

            zoomControl: true

        });


    /* =====================================================
       POSIÇÕES
    ===================================================== */

    const positionsArray =
        ride.data
            .filter(position =>
                position.latitude != null &&
                position.longitude != null
            )
            .map(position => [
                position.latitude,
                position.longitude
            ]);


    if (positionsArray.length === 0) {

        console.error(
            "Nenhuma posição válida para o mapa."
        );

        return;
    }


    /* =====================================================
       MAPA
    ===================================================== */

    L.tileLayer(
        "https://tile.openstreetmap.org/{z}/{x}/{y}.png",
        {
            minZoom: 5,
            maxZoom: 20,
            attribution: "&copy; OpenStreetMap"
        }
    ).addTo(map);


    /* =====================================================
       TRAJETO
    ===================================================== */

    const polyline =
        L.polyline(
            positionsArray,
            {
                color: "#7c3aed",
                weight: 5,
                opacity: 0.9
            }
        ).addTo(map);


    /* =====================================================
       INÍCIO
    ===================================================== */

    L.marker(
        positionsArray[0]
    )
        .addTo(map)
        .bindPopup("Início");


    /* =====================================================
       FINAL
    ===================================================== */

    if (
        positionsArray.length > 1
    ) {

        L.marker(
            positionsArray[
                positionsArray.length - 1
            ]
        )
            .addTo(map)
            .bindPopup("Final");

    }


    /* =====================================================
       ENQUADRAR TRAJETO
    ===================================================== */

    if (
        positionsArray.length > 1
    ) {

        map.fitBounds(
            polyline.getBounds(),
            {
                padding: [30, 30]
            }
        );

    } else {

        map.setView(
            positionsArray[0],
            15
        );

    }


    /* =====================================================
       BOTÃO VOLTAR
    ===================================================== */

    const backButton =
        document.querySelector("#backButton");

    if (backButton) {

        backButton.addEventListener(
            "click",
            () => {

                window.location.href =
                    "./index.html";

            }
        );

    }


    /* =====================================================
       BOTÃO EXCLUIR
    ===================================================== */

    const deleteButton =
        document.querySelector("#deletebtn");


    if (deleteButton) {

        deleteButton.addEventListener(
            "click",
            () => {

                const confirmed =
                    confirm(
                        "Tem certeza que deseja excluir esta corrida?"
                    );


                if (!confirmed) {
                    return;
                }


                deleteRide(rideID);

                window.location.href =
                    "./index.html";

            }
        );

    }

});