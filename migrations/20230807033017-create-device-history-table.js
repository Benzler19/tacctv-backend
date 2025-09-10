'use strict';
/** @type {import('sequelize-cli').Migration} */
module.exports = {
  async up(queryInterface, Sequelize) {
    await queryInterface.createTable('device_history_table', {
      id: {
        allowNull: false,
        autoIncrement: true,
        primaryKey: true,
        type: Sequelize.INTEGER
      },
      // device_table_uuid: {
      //   type: Sequelize.INTEGER
      // },
      device_temp: {
        type: Sequelize.FLOAT
      },
      batt_power: {
        type: Sequelize.FLOAT
      },
      batt_current: {
        type: Sequelize.FLOAT
      },
      batt_voltage: {
        type: Sequelize.FLOAT
      },
      pea_power: {
        type: Sequelize.FLOAT
      },
      pea_current: {
        type: Sequelize.FLOAT
      },
      pea_voltage: {
        type: Sequelize.FLOAT
      },
      cam_power: {
        type: Sequelize.FLOAT
      },
      cam_current: {
        type: Sequelize.FLOAT
      },
      cam_voltage: {
        type: Sequelize.FLOAT
      },
      createdAt: {
        allowNull: false,
        type: Sequelize.DATE
      },
      updatedAt: {
        allowNull: false,
        type: Sequelize.DATE
      }
    });
  },
  async down(queryInterface, Sequelize) {
    await queryInterface.dropTable('device_history_table');
  }
};