'use strict';
const {
  Model
} = require('sequelize');
module.exports = (sequelize, DataTypes) => {
  class Province extends Model {
    /**
     * Helper method for defining associations.
     * This method is not a part of Sequelize lifecycle.
     * The `models/index` file will call this method automatically.
     */
    static associate({Address}) {
      // // define association here
      // Province.hasMany(Address,{foreignKey:'id'})
    }
  }
  Province.init({
    id: {
      type: DataTypes.INTEGER,
      primaryKey: true, // Specify 'id' as the primary key
      autoIncrement: true // If it's an auto-incrementing primary key
  },
    code: DataTypes.STRING,
    name: DataTypes.STRING
  }, {
    sequelize,
    tableName: 'province_table',
    modelName: 'Province',
    createdAt: false,
    updatedAt: false
  });
  return Province;
};