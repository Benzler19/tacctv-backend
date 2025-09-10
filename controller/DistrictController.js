const { District } = require('../models');
const { Op } = require('sequelize');

exports.index = async (req, res) => {
    try {
        const data = await District.findAll();
        
        return res.send(data);
    } catch (error) {
        console.log(error);
    }
}

exports.find = async (req, res) => {
    try {
      const { id } = req.params;
      const data = await District.findOne({ where: { id } });
      return res.status(500).json(data);
    } catch (error) {
      console.log(error);
      return res.status(500).send({ message: "error" });
    }
  };
