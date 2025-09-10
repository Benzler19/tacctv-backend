'use strict';
const {
  Model
} = require('sequelize');
module.exports = (sequelize, DataTypes) => {
  class District extends Model {
    /**
     * Helper method for defining associations.
     * This method is not a part of Sequelize lifecycle.
     * The `models/index` file will call this method automatically.
     */
    static associate(models) {
      // define association here
    }

    static associate({ Province }) {
      // define association here
      this.hasOne(Province, {foreignKey: 'id'})
    }
  }
  District.init({
    id: {
      type: DataTypes.INTEGER,
      primaryKey: true,
      autoIncrement: true 
  },
    code: DataTypes.STRING,
    name_th: DataTypes.STRING,
    name_en: DataTypes.STRING,
    province_id: DataTypes.INTEGER
  }, {
    sequelize,
    tableName: 'district_table',
    modelName: 'District',
    createdAt: false,
    updatedAt: false
  });
  return District;
};