function createNewRide(){
    const rideID = Date.now() // date now pega o exato momento que apertou start
    const rideRecord = {
        data: [],
        startTime: rideID,
        stopTime: null
    }
   saveRideRecord(rideID, rideRecord)
    return rideID

}

function deleteRide(rideID){
    localStorage.removeItem(rideID)
}
function getAllRides() {

    const rides = [];

    for (let i = 0; i < localStorage.length; i++) {

        const key = localStorage.key(i);

        if (!key) {
            continue;
        }

        const value = localStorage.getItem(key);

        if (!value) {
            continue;
        }

        try {

            const parsed = JSON.parse(value);

            if (
                parsed &&
                Array.isArray(parsed.data) &&
                parsed.startTime !== undefined &&
                parsed.stopTime !== undefined
            ) {

                rides.push([
                    key,
                    value
                ]);

            }

        } catch {

            // Não é uma corrida.
            // Ignora.
        }
    }

    return rides;
}

function getRideRecord(rideID) {

    const value =
        localStorage.getItem(rideID);

    if (!value) {
        return null;
    }

    try {

        return JSON.parse(value);

    } catch (error) {

        console.error(
            "Erro ao ler corrida:",
            rideID,
            error
        );

        return null;
    }
}
function saveRideRecord(rideID, rideRecord){
    localStorage.setItem(rideID, JSON.stringify(rideRecord))
}


function addPosition(rideID, position){
    const rideRecord = getRideRecord(rideID)
    const newData = {
        accuracy: position.coords.accuracy,
        altitude: position.coords.altitude,
        altitudeAccuracy: position.coords.altitudeAccuracy,
        heading: position.coords.heading,
        latitude: position.coords.latitude,
        longitude: position.coords.longitude,
        speed: position.coords.speed,
        timestamp: position.timestamp
    }
    rideRecord.data.push(newData)
    saveRideRecord(rideID, rideRecord)
    
}

function updateStopTime(rideID){
    const rideRecord = getRideRecord(rideID)
    rideRecord.stopTime = Date.now()
    saveRideRecord(rideID, rideRecord)

}