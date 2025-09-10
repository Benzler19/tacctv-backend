"use strict";
/** @type {import('sequelize-cli').Migration} */
module.exports = {
  async up(queryInterface, Sequelize) {
    await queryInterface.createTable(
      "device_table",
      {
        id: {
          allowNull: false,
          autoIncrement: true,
          primaryKey: true,
          type: Sequelize.INTEGER,
        },
        uuid: {
          type: Sequelize.UUID,
          defaultValue: Sequelize.UUIDV4,
        },
        device_name: {
          type: Sequelize.STRING,
        },
        device_ip: {
          type: Sequelize.STRING,
        },
        device_mac: {
          type: Sequelize.STRING,
        },
        device_id: {
          type: Sequelize.STRING,
        },
        device_rssi: {
          type: Sequelize.STRING,
        },
        device_temp: {
          type: Sequelize.FLOAT,
        },
        device_type: {
          type: Sequelize.INTEGER,
        },
        batt_power: {
          type: Sequelize.FLOAT,
        },
        batt_current: {
          type: Sequelize.FLOAT,
        },
        batt_voltage: {
          type: Sequelize.FLOAT,
        },
        pea_power: {
          type: Sequelize.FLOAT,
        },
        pea_current: {
          type: Sequelize.FLOAT,
        },
        pea_voltage: {
          type: Sequelize.FLOAT,
        },
        cam_power: {
          type: Sequelize.FLOAT,
        },
        cam_current: {
          type: Sequelize.FLOAT,
        },
        cam_voltage: {
          type: Sequelize.FLOAT,
        },
        longitude: {
          type: Sequelize.STRING,
        },
        latitude: {
          type: Sequelize.STRING,
        },
        createdAt: {
          allowNull: false,
          type: Sequelize.DATE,
        },
        updatedAt: {
          allowNull: false,
          type: Sequelize.DATE,
        },
        device_from: {
          allowNull: false,
          type: Sequelize.STRING,
        },
      },
      {
        charset: "utf8",
        collate: "utf8_general_ci",
      }
    );
  },
  async down(queryInterface, Sequelize) {
    await queryInterface.dropTable("device_table");
  },
};
