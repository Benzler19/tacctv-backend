const { SubDistrict } = require('../models');
const { Op } = require('sequelize');

exports.index = async (req, res) => {
    try {
        const data = await SubDistrict.findAll();
        return res.send(data);
    } catch (error) {
        console.log(error);
    }
}

exports.find = async (req, res) => {
    try {
      const { id } = req.params;
      const data = await SubDistrict.findOne({ where: { id } });
      return res.status(500).json(data);
    } catch (error) {
      console.log(error);
      return res.status(500).send({ message: "error" });
    }
  };
