'use strict';
const {
  Model
} = require('sequelize');
module.exports = (sequelize, DataTypes) => {
  class Issue_history_table extends Model {
    static associate({ Issue_type_table, Device_table,site_table, Device_history_table }) {
        this.belongsTo(Issue_type_table, { foreignKey: 'issue_type_table_uuid' });
        this.belongsTo(Device_table, {foreignKey: 'device_table_uuid'})
        this.belongsTo(site_table, { foreignKey: 'site_table_uuid' });
        this.belongsTo(Device_history_table, { foreignKey: 'device_history_table_uuid' });
    }
  }
  Issue_history_table.init({
    issue_history_table_uuid: {
        type: DataTypes.UUID,
        defaultValue: DataTypes.UUIDV4,
        primaryKey: true, 
  },
    issue_type_table_uuid: {
        type: DataTypes.UUID,
    },
    device_history_table_uuid:{
        type: DataTypes.UUID,
    },
    site_table_uuid:{
        type: DataTypes.INTEGER,
    },
    description: DataTypes.STRING,
    device_table_uuid:{
        type: DataTypes.INTEGER,
    },
    status:{
      type: DataTypes.STRING,
  },
    updateby:DataTypes.STRING,
    updatedate: DataTypes.STRING,
  }, {
    sequelize,
    tableName: 'issue_history_table',
    modelName: 'Issue_history_table',
    createdAt: false,
    updatedAt: false
  });
  return Issue_history_table;
};