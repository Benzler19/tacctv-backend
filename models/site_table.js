"use strict";
const { Model } = require("sequelize");
module.exports = (sequelize, DataTypes) => {
  class site_table extends Model {
    static associate({ Address, Device_table }) { // แก้ไข alias ให้ตรงกับการเรียกใน include
      this.belongsToMany(Address, { through: 'site_has_address' });
      site_table.belongsToMany(Device_table, { through: "device_has_site"});
    }
  
    toJSON() {
      return {
        ...this.get(),
        site_has_address: undefined,
        device_has_site: undefined,
      };
    }
  }
  
  site_table.init(
    {
      site_name: DataTypes.STRING,
      site_code: DataTypes.STRING,
      longitude: DataTypes.STRING,
      latitude: DataTypes.STRING
    },
    {
      sequelize,
      tableName: "site_tables",
      modelName: "site_table",
    }
  );
  return site_table;
};
