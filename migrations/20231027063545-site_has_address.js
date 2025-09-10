'use strict';


/** @type {import('sequelize-cli').Migration} */
module.exports = {
  async up (queryInterface, DataTypes) {
    /**
     * Add altering commands here.
     *
     * Example:
     * await queryInterface.createTable('users', { id: Sequelize.INTEGER });
     */
    await queryInterface.createTable('site_has_address', { 
      id: {
        allowNull: false,
        autoIncrement: true,
        primaryKey: true,
        type: DataTypes.INTEGER
      },
      siteTableId: {
        type: DataTypes.INTEGER ,
        references:{
          model: 'site_tables',
          key: 'id',

        },
        onUpdate: 'CASCADE',
        onDelete: 'CASCADE',
      },
      AddressAddressTableUuid: {
        type: DataTypes.UUID,
        references:{
          model: 'address_table',
          key: 'address_table_uuid',

        },
        onUpdate: 'CASCADE',
        onDelete: 'CASCADE',
      }

     });
  },

  async down (queryInterface, DataTypes) {
    /**
     * Add reverting commands here.
     *
     * Example:
     * await queryInterface.dropTable('users');
     */
    await queryInterface.dropTable('site_has_address');
  }
};
