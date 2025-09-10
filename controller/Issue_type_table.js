const { Issue_type_table } = require("../models");

exports.index = async (req, res) => {
  try {
    const data = await Issue_type_table.findAll();
    return res.status(200).json(data);
  } catch (error) {
    console.log(error);
    return res.status(500).send({ message: "error" });
  }
};
