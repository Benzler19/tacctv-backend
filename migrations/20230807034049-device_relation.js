'use strict';

/** @type {import('sequelize-cli').Migration} */
module.exports = {
  async up(queryInterface, Sequelize) {
    /**
     * Add altering commands here.
     *
     * Example:
     * await queryInterface.createTable('users', { id: Sequelize.INTEGER });
     */
    // return queryInterface.addColumn(
    //   'device_history_table', 'device_table_uuid',
    //   {
    //     type: Sequelize.INTEGER,
    //     after: 'id',
    //     references: {
    //       model: 'device_table',
    //       key: 'id',
    //     },
    //     onUpdate: 'CASCADE',
    //     onDelete: 'CASCADE',
    //   })
  },

  async down(queryInterface, Sequelize) {
    /**
     * Add reverting commands here.
     *
     * Example:
     * await queryInterface.dropTable('users');
     */
    // return queryInterface.removeColumn(
    //   'device_history_table',
    //   'device_table_uuid'
    // );
  }
};
