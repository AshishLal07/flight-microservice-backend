function addRowLockOnFlights(flightsId) {
    return `SELECT * FROM Flights WHERE Flights.id = ${flightsId} FOR UPDATE`
}



module.exports = {
    addRowLockOnFlights,
}