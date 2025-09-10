'use strict';
const {
  Model
} = require('sequelize');
module.exports = (sequelize, DataTypes) => {
  class Device_history_table extends Model {
    /**
     * Helper method for defining associations.
     * This method is not a part of Sequelize lifecycle.
     * The `models/index` file will call this method automatically.
     */
    static associate({Device_table}) {
      // define association here
      this.belongsTo(Device_table, {foreignKey: 'device_table_uuid'});
    }
  }
  Device_history_table.init({
    device_table_uuid: DataTypes.INTEGER,
    device_temp: DataTypes.FLOAT,
    batt_power: DataTypes.FLOAT,
    batt_current: DataTypes.FLOAT,
    batt_voltage: DataTypes.FLOAT,
    pea_power: DataTypes.FLOAT,
    pea_current: DataTypes.FLOAT,
    pea_voltage: DataTypes.FLOAT,
    cam_power: DataTypes.FLOAT,
    cam_current: DataTypes.FLOAT,
    cam_voltage: DataTypes.FLOAT,
  }, {
    sequelize,
    tableName: 'device_history_table',
    modelName: 'Device_history_table',
  });
  return Device_history_table;
};