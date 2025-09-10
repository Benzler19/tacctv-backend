const { Device_table,site_table,Address,District } = require("../models");
const { Op } = require("sequelize");
exports.index = async (req, res) => {
  try {
    const data = await Device_table.findAll({
      include: [
        {
          model: site_table,
          include: [
            {
              model: Address,
              include: [ {
                model: District,
                as: "district",
              },],
            },
          ],
        },
      ],
    });
    return res.send(data);
  } catch (error) {
    console.log(error);
  }
};


exports.update_type = async (req, res) => {
  try {
    const id = req.params.id;
    const { device_type, latitude, longitude, device_name, device_from } = req.body;
    console.log('device_from >>>>>>>', req.body)
    const device = await Device_table.findOne({ where: { id: id } });
    device.device_name = device_name;
    device.latitude = latitude;
    device.longitude = longitude;
    device.device_type = device_type;
    device.device_from = device_from;
    device.changed("updatedAt", true);
    device.updatedAt = new Date();
    if (await device.save()) {
      console.log('device', device)
      return res.json({ message: "success" });
    } else {
      return res.json({ message: "failed" });
    }
  } catch (error) {
    console.log(error);
  }
};

exports.find = async (req, res) => {
  try {
    const id = req.params.id;
    const device = await Device_table.findOne({ where: { id: id } });

    return res.send(device);
  } catch (error) {
    console.log(error);
  }
};

exports.register = async (data) => {
  try {
    const dev_prev = await Device_table.findOne({
      attributes: ["id", "device_id", "device_ip"],
      where: { device_id: data.device_id },
    });
    if (!dev_prev) {
      const device = await new Device_table();
      device.device_name = data.device_name;
      device.device_ip = data.device_ip;
      device.device_mac = data.device_mac;
      device.device_id = data.device_id;
      device.device_rssi = data.device_wifi_rssi;
      device.device_temp = data.device_temp;
      device.device_type = 0;
      device.device_from = data.device_from;

      if (await device.save()) {
        console.log("save");
      } else {
        console.log("error");
      }
    } else {
      dev_prev.device_ip = data.device_ip;
      dev_prev.device_rssi = data.device_wifi_rssi;
      dev_prev.device_temp = data.device_temp;
      if (await dev_prev.save()) {
        console.log("save");
      } else {
        console.log("error");
      }
    }

    console.log(data);
  } catch (error) {
    console.log(error);
  }
};

exports.update_attributes = async (data, id) => {
  try {
    // const device = await Device_table.findOne({ where: { device_id: id, device_type: { [Op.not]: 0 } } });
    const device = await Device_table.findOne({ where: { device_id: id } });

    if (device) {
      device.device_temp = data.device_temp;
      device.batt_voltage = data.batt_vol;
      device.batt_power = data.batt_power;
      device.batt_current = data.batt_current;
      device.cam_voltage = data.cam_voltage != "nan" ? data.cam_voltage : null;
      device.cam_power = data.cam_power != "nan" ? data.cam_power : null;
      device.cam_current = data.cam_current != "nan" ? data.cam_current : null;
      device.pea_voltage = data.pea_voltage != "nan" ? data.pea_voltage : null;
      device.pea_power = data.pea_power != "nan" ? data.pea_power : null;
      device.pea_current = data.pea_current != "nan" ? data.pea_current : null;
      device.changed("updatedAt", true);
      device.updatedAt = new Date();

      if (await device.save()) {
        console.log("update is success");
        return device.id;
      } else {
        console.log("failed to update");
      }
    } else {
    }
  } catch (error) {
    console.log(error);
  }
};

exports.lifetime = async (id) => {
  try {
    const device = await Device_table.findOne({
      attributes: ["id", "device_id", "updatedAt"],
      where: { device_id: id },
    });
    if (device) {
      console.log("update life time");
      device.changed("updatedAt", true);
      device.updatedAt = new Date();
      if (await device.save()) {
        console.log("update lifetime success ");
      } else {
        console.log("update lifetime failed");
      }
    } else {
      console.log("update lifetime error");
    }
  } catch (error) {
    console.log(error);
  }
};

exports.allofsite = async (req, res) => {
  try {
    const data = await Device_table.findAll({
      include: { model: site_table, required: false },
      where: {
        "$site_tables.id$": null,
      },
    });
    return res.status(200).send(data);
  } catch (error) {
    console.log(error);
  }
};

exports.destroy = async (req, res) => {
  try {
    const { id } = req.params;
    const { device_type } = req.body;
    const models = await Device_table.findOne({ where: { id } });
    models.device_type = device_type;

    if (await models.save()) {
      return res.status(200).send({ message: "success" });
    }
    return res.status(200).send({ message: "failed" });
  } catch (error) {
    console.log(error);
    return res.status(500).send({ message: "error" });
  }
};
