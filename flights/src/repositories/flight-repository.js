const CrudRepository = require("./crud-repository");
const { Flight, Airplane, Airport, City } = require("../models");
const { Sequelize } = require("sequelize");
const db = require("../models");
const { addRowLockOnFlights } = require("./queries");

class FlightRepository extends CrudRepository {
    constructor() {
        super(Flight);
    }

    async getAllFlights(filter, sort) {
        try {
            const resp = await Flight.findAll({
                include: [{
                    model: Airplane,
                    as: "airplaneDetails",
                    required: true
                },
                {
                    model: Airport,
                    required: true,
                    as: "departureAirport",
                    on: {
                        col1: Sequelize.where(Sequelize.col("Flight.departureAirportId"), "=", Sequelize.col("departureAirport.code"))
                    },
                    include: { model: City, required: true }
                },
                {
                    model: Airport,
                    required: true,
                    as: "arrivalAirport",
                    on: {
                        col1: Sequelize.where(Sequelize.col("Flight.arrivalAirportId"), "=", Sequelize.col("arrivalAirport.code"))
                    }
                },
                ],
                where: filter,
                order: sort,

            });
            return resp;
        } catch (error) {
            console.log(error)
        }

    }

    async updateRemainingSeats(flightId, seats, dec = true) {
        const transaction = await db.sequelize.transaction();
        try {
            // it will provide a lock on row, for concurrent operations,
            await db.sequelize.query(addRowLockOnFlights(flightId));

            const flight = await Flight.findByPk(flightId);
            if (dec) {
                await flight.decrement("totalSeat", { by: seats }, { transaction: transaction });
            } else {
                await flight.increment("totalSeat", { by: seats }, { transaction: transaction });
            }
            await transaction.commit();
            return flight;

        } catch (error) {
            await transaction.rollback();
            throw error;
        }
    }
}


module.exports = FlightRepository;
