'use strict';
const {
  Model
} = require('sequelize');
module.exports = (sequelize, DataTypes) => {
  class SubDistrict extends Model {
    /**
     * Helper method for defining associations.
     * This method is not a part of Sequelize lifecycle.
     * The `models/index` file will call this method automatically.
     */
    static associate({District}) {
      // define association here
      this.hasOne(District, {foreignKey: 'id'})
    }
  }
  SubDistrict.init({
    id: {
      type: DataTypes.INTEGER,
      primaryKey: true, // Specify 'id' as the primary key
      autoIncrement: true // If it's an auto-incrementing primary key
  },
    zip_code: DataTypes.INTEGER,
    name_th: DataTypes.STRING,
    name_en: DataTypes.STRING,
    district_id: DataTypes.INTEGER
  }, {
    sequelize,
    tableName: 'sub_district_table',
    modelName: 'SubDistrict',
    createdAt: false,
    updatedAt: false
  });
  return SubDistrict;
};