'use strict';

/** @type {import('sequelize-cli').Migration} */
module.exports = {
  async up (queryInterface, Sequelize) {
    /**
     * Add altering commands here.
     *
     * Example:
     * await queryInterface.createTable('users', { id: Sequelize.INTEGER });
     */
    // await queryInterface.addConstraint({})
    await queryInterface.addConstraint('address_table', {
      type: 'foreign key', // ประเภทของการจำกัด เช่น 'unique', 'check', 'foreign key' และอื่น ๆ
      fields: ['province_table_uuid'], // ชื่อฟิลด์ที่ต้องการให้เป็น unique
      references: {
        table: 'province_table',
        field: 'id',
      },
      onDelete:"CASCADE",
      onUpdate:"CASCADE",
    });
  },

  async down (queryInterface, Sequelize) {
    /**
     * Add reverting commands here.
     *
     * Example:
     * await queryInterface.dropTable('users');
     */
    await queryInterface.dropTable('address_table');
  }
};
