'use strict';
const {
  Model
} = require('sequelize');
const { Enums } = require('../utils/common');
const { FAILED, PENDING, SUCCESS } = Enums.TICKET_STATUS;

module.exports = (sequelize, DataTypes) => {
  class Ticket extends Model {
    /**
     * Helper method for defining associations.
     * This method is not a part of Sequelize lifecycle.
     * The `models/index` file will call this method automatically.
     */
    static associate(models) {
      // define association here
    }
  }
  Ticket.init({
    subject: {
      type: DataTypes.STRING,
      allowNull: false,
    },
    content: {
      type: DataTypes.STRING,
      allowNull: false,
    },
    recepientEmail: {
      type: DataTypes.STRING,
      allowNull: false,
    },
    status: {
      type: DataTypes.ENUM,
      values: [FAILED, PENDING, SUCCESS],
      allowNull: false,
      defaultValue: PENDING
    }
  }, {
    sequelize,
    modelName: 'Ticket',
  });
  return Ticket;
};