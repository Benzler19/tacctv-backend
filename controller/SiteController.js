const { site_table,Address,Device_table } = require("../models");
exports.index = async (req, res) => {
  try {
    const data = await site_table.findAll({
      include: [
        {
          model: Device_table
        },
        {
          model: Address,
        },
      ],
    });
    return res.status(200).send(data);
  } catch (error) {
    console.log(error);
  }
};

exports.store = async (req, res) => {
  try {
    const { site_name, site_code, device } = req.body;
    console.log(device);
    const models = await new site_table();
    models.site_name = site_name;
    models.site_code = site_code;

    if (await models.save()) {
      device.forEach(async (val) => {
        const devicetemp = await Device_table.findOne({
          where: { device_id: val },
        });
        await models.addDevice_table(devicetemp.id);
      });
      return res.status(200).send({ message: "success" });
    } else {
      return res.status(200).send({ message: "failed" });
    }
  } catch (error) {
    console.log(error);
  }
};

exports.find = async (req, res) => {
  try {
    const { id } = req.params;
    const data = await site_table.findOne({
      where: { id },
      include: Device_table,
    });
    return res.status(200).send(data);
  } catch (error) {
    console.log(error);
  }
};

exports.update = async (req, res) => {
  try {
    const { id } = req.params;
    const { site_name, site_code, devices } = req.body;
    const models = await site_table.findOne({ where: { id } });
    models.site_name = site_name;
    models.site_code = site_code;
    if (await models.save()) {
      models.addDevice_table(devices);
      return res.status(200).send({ message: "success" });
    } else {
      return res.status(200).send({ message: "failed" });
    }
  } catch (error) {
    console.log(error);
    return res.status(500).send({ message: "error" });
  }
};

exports.destroy = async (req, res) => {
  try {
    const { id } = req.params;
    const models = await site_table.findOne({ where: { id } });
    await models.removeDevice_table();
    if (await models.destroy()) {
      return res.status(200).send({ message: "success" });
    } else {
      return res.status(200).send({ message: "failed" });
    }
  } catch (error) {
    console.log(error);
    return res.status(500).send({ message: "error" });
  }
};
