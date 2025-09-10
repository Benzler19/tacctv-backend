'use strict';
const {
  Model
} = require('sequelize');
module.exports = (sequelize, DataTypes) => {
  class Address extends Model {
    /**
     * Helper method for defining associations.
     * This method is not a part of Sequelize lifecycle.
     * The `models/index` file will call this method automatically.
     */
    static associate({Province,site_table,District,SubDistrict}) {
      // define association here
      this.belongsTo(Province, {
        foreignKey: 'province_table_uuid', 
        as: 'province', 
      });
      this.belongsTo(District, {
        foreignKey: 'district_table_uuid', 
        as: 'district', 
      });
      this.belongsTo(SubDistrict, {
        foreignKey: 'sub_district_table_uuid', 
        as: 'subdistrict',
      });
      
      Address.belongsToMany(site_table, { through: 'site_has_address' });

    }
    toJSON() {
      return {
        ...this.get(),
        site_has_address: undefined
      };
    }
  }
  Address.init({
    address_table_uuid: {
      type: DataTypes.UUID,
      defaultValue: DataTypes.UUIDV4,
      primaryKey: true, 
    },
    address_info: DataTypes.STRING,
    province_table_uuid: DataTypes.INTEGER,
    district_table_uuid: DataTypes.INTEGER,
    sub_district_table_uuid: DataTypes.INTEGER,
    ref_uuid: {
      type: DataTypes.UUID,
      defaultValue: DataTypes.UUIDV4,
    },
    ref_type: DataTypes.INTEGER
  }, {
    sequelize,
    tableName: 'address_table',
    modelName: 'Address',
    createdAt: false,
    updatedAt: false
  });
  return Address;
};