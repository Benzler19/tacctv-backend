'use strict';
const {
  Model
} = require('sequelize');
module.exports = (sequelize, DataTypes) => {
  class Issue_type_table extends Model {
    static associate({  }) {

    }
  }
  Issue_type_table.init({
    issue_type_table_uuid: {
        type: DataTypes.UUID,
        defaultValue: DataTypes.UUIDV4,
        primaryKey: true, 
    },
    issue_name: DataTypes.STRING,
    issue_code: DataTypes.STRING,
    }, {
    sequelize,
    tableName: 'issue_type_table',
    modelName: 'Issue_type_table',
    createdAt: false,
    updatedAt: false
    });
  return Issue_type_table;
};