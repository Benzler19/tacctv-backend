'use strict';
/** @type {import('sequelize-cli').Migration} */
module.exports = {
  async up(queryInterface, Sequelize) {
    await queryInterface.createTable('Addresses', {
      id: {
        allowNull: false,
        autoIncrement: true,
        primaryKey: true,
        type: Sequelize.INTEGER
      },
      address_table_uuid: {
        type: Sequelize.STRING
      },
      address_info: {
        type: Sequelize.STRING
      },
      province_table_uuid: {
        type: Sequelize.INTEGER
      },
      district_table_table: {
        type: Sequelize.INTEGER
      },
      sub_district_table: {
        type: Sequelize.INTEGER
      },
      ref_uuid: {
        type: Sequelize.STRING
      },
      ref_type: {
        type: Sequelize.INTEGER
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
    await queryInterface.dropTable('Addresses');
  }
};