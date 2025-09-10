'use strict';
const {
  Model
} = require('sequelize');
module.exports = (sequelize, DataTypes) => {
  class Device_table extends Model {
    /**
     * Helper method for defining associations.
     * This method is not a part of Sequelize lifecycle.
     * The `models/index` file will call this method automatically.
     */
    static associate({ Device_history_table,site_table,Address,Issue_history_table }) {
      // define association here
      this.hasOne(Device_history_table, {foreignKey: 'device_table_uuid'})
      // this.hasOne(site_table, {foreignKey: 'id'})
      // this.hasOne(Issue_history_table, {foreignKey: 'issue_history_table_uuid'})
      
      this.belongsToMany(site_table, { through: "device_has_site"});
      // Device_table.belongsToMany(site_table, {through: "device_has_site"});
    }
    toJSON() {
      return { ...this.get(), device_has_site: undefined };
    }
  }
  Device_table.init({
    uuid: {
      type: DataTypes.UUID,
      defaultValue: DataTypes.UUIDV4,
    },
    device_name: DataTypes.STRING,
    device_ip: DataTypes.STRING,
    device_mac: DataTypes.STRING,
    device_id: DataTypes.STRING,
    device_rssi: DataTypes.STRING,
    device_type: DataTypes.INTEGER,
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
    longitude: DataTypes.STRING,
    latitude: DataTypes.STRING,
    site_table_uuid: DataTypes.INTEGER,
    device_from: DataTypes.STRING
  }, {
    sequelize,
    tableName: 'device_table',
    modelName: 'Device_table',
  });
  return Device_table;
};