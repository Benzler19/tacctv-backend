const { user_table } = require("../models");
const bcrypt = require("bcryptjs");

exports.index = async (req, res) => {
  try {
    const models = await user_table.findAll();
    return res.status(200).send(models);
  } catch (error) {
    console.log(error);
    return res.status(500).send({ status: "error", message: error.message });
  }
};

exports.store = async (req, res) => {
  try {
    const { firstname, lastname, username, password, email, telephone } =
      req.body;
    const newpassword = await bcrypt.hash(password, 12);
    const models = await new user_table();
    models.firstname = firstname;
    models.lastname = lastname;
    models.username = username;
    models.password = newpassword;
    models.email = email;
    models.telephone = telephone;

    if (await models.save()) {
      return res.status(200).send({ message: "success" });
    }
    return res.status(200).send({ message: "failed" });
  } catch (error) {
    console.log(error);
    return res.status(500).send({ message: "error" });
  }
};

exports.find = async (req, res) => {
  try {
    const { id } = req.params;
    const models = await user_table.findOne({ where: { id } });
    return res.status(200).send(models);
  } catch (error) {
    console.log(error);
    return res.status(500).send({ message: "error" });
  }
};

exports.update = async (req, res) => {
  try {
    const { id } = req.params;
    const { firstname, lastname, username, password, email, telephone } =
      req.body;
    const models = await user_table.findOne({
      where: {
        id,
      },
    });

    models.firstname = firstname;
    models.lastname = lastname;
    models.username = username;
    models.email = email;
    models.telephone = telephone;

    if (password) {
      const newpassword = await bcrypt.hash(password, 12);
      models.password = newpassword;
    }

    models.changed("updatedAt", true);
    models.updatedAt = new Date();

    if (await models.save()) {
      return res.status(200).send({ message: "success" });
    }
    return res.status(200).send({ message: "failed" });
  } catch (error) {
    console.log(error);
    return res.status(500).send({ message: "error" });
  }
};

exports.destroy = async (req, res) => {
  try {
    const { id } = req.params;
    const models = await user_table.findOne({
      where: {
        id,
      },
    });

    if (await models.destroy()) {
      return res.status(200).send({ message: "success" });
    } else {
      return res.status(200).send({ message: "failed" });
    }
  } catch (error) {
    return res.status(500).send({ messag: "error" });
  }
};
