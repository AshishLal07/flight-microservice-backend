'use strict';

const { Op } = require('sequelize');

/** @type {import('sequelize-cli').Migration} */
module.exports = {
  async up(queryInterface, Sequelize) {
    /**
     * Add seed commands here.
     *
     * Example:
     * await queryInterface.bulkInsert('People', [{
     *   name: 'John Doe',
     *   isBetaMember: false
     * }], {});
    */
    await queryInterface.bulkInsert('Cities', [
      {
        name: "New Delhi",
        createdAt: new Date(),
        updatedAt: new Date(),
      },
      {
        name: "Bengluru",
        createdAt: new Date(),
        updatedAt: new Date(),
      },
      {
        name: "Mumbai",
        createdAt: new Date(),
        updatedAt: new Date(),
      },
      {
        name: "Varanasi",
        createdAt: new Date(),
        updatedAt: new Date(),
      }
    ])
  },

  async down(queryInterface, Sequelize) {
    /**
     * Add commands to revert seed here.
     *
     * Example:
     * await queryInterface.bulkDelete('People', null, {});
     */
    queryInterface.bulkDelete('Cities', null, { [Op.or]: { name: "New Delhi", name: "Bengluru", name: "Mumbai", name: "Varanasi" } });
  }
};
