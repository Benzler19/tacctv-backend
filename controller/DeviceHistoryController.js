const { Device_history_table, Device_table } = require("../models");
const { Op, Sequelize } = require("sequelize");

exports.index = async (req, res) => {
  try {
    const result = await Device_history_table.findAll({
      order: [["id", "DESC"]],
      limit: 100,
      include: [{ model: Device_table }],
    });
    return res.send(result);
  } catch (error) {
    console.log(error);
  }
};

exports.store = async (data, id) => {
  try {
    console.log("in history data ", data);
    const device = await Device_table.findOne({
      where: { id: id, device_type: { [Op.not]: 0 } },
    });
    if (device) {
      const dev = await new Device_history_table();
      dev.device_table_uuid = id;
      dev.device_temp = data.device_temp;
      dev.batt_voltage = data.batt_vol;
      dev.batt_power = data.batt_power;
      dev.batt_current = data.batt_current;
      dev.pea_voltage = data.pea_vol != "nan" ? data.pea_vol : null;
      dev.pea_power = data.pea_power != "nan" ? data.pea_power : null;
      dev.pea_current = data.pea_current != "nan" ? data.pea_current : null;
      dev.cam_voltage = data.cam_voltage != "nan" ? data.cam_voltage : null;
      dev.cam_power = data.cam_power != "nan" ? data.cam_power : null;
      dev.cam_current = data.cam_current != "nan" ? data.cam_current : null;

      if (await dev.save()) {
        console.log("insert history success");
      } else {
        console.log("insert history error");
      }
    }
  } catch (error) {
    console.log(error);
  }
};

exports.findLimit = async (req, res) => {
  try {
    const id = req.params.id;
    const limits = req.params.limits;
    const data = await Device_history_table.findAll({
      where: { device_table_uuid: id },
      order: [["id", "DESC"]],
      limit: parseInt(limits),
    });
    return res.send(data);
  } catch (error) {
    console.log(error);
    return res.send({ message: "error" });
  }
};

exports.avg_table = async (req, res) => {
  try {
    const { id } = req.params;
    const today = new Date();
    const endDate = new Date(today);
    const startDate = new Date(today);

    const averagePowers = [];

    for (let i = 0; i < 7; i++) {
      startDate.setDate(today.getDate() - i);
      startDate.setHours(0, 0, 0, 0);

      endDate.setDate(today.getDate() - i);
      endDate.setHours(23, 59, 59, 999);

      const data = await Device_history_table.findAll({
        where: {
          device_table_uuid: id,
          createdAt: {
            [Op.between]: [startDate, endDate],
          },
        },
        attributes: [
          [Sequelize.fn("avg", Sequelize.col("cam_power")), "avg_power"],
          [Sequelize.literal("DATE(\"createdAt\")"), "day"],
          "device_table_uuid",
        ],
        group: [Sequelize.literal("DATE(\"createdAt\")"), "device_table_uuid"],
      });

      averagePowers.push(data[0]);
    }

    return res.status(200).json(averagePowers);
  } catch (error) {
    console.log(error);
    res.status(500).json({ message: "error" });
  }
};

exports.avg_power = async (req, res) => {
  try {
    const today = new Date();
    const endDate = new Date(today);
    const startDate = new Date(today);

    const averagePowers = [];

    for (let i = 0; i < 7; i++) {
      startDate.setDate(today.getDate() - i);
      startDate.setHours(0, 0, 0, 0);

      endDate.setDate(today.getDate() - i);
      endDate.setHours(23, 59, 59, 999);

      const data = await Device_history_table.findAll({
        where: {
          createdAt: {
            [Op.between]: [startDate, endDate],
          },
        },
        attributes: [
          [Sequelize.fn("avg", Sequelize.col("cam_power")), "avg_power"],
          [Sequelize.literal("DATE(\"createdAt\")"), "day"],
        
        ],
        group: [Sequelize.literal("DATE(\"createdAt\")")],
      });
      averagePowers.push(data[0]);
    }

    return res.status(200).json(averagePowers);
  } catch (error) {
    console.log(error);
    res.status(500).json({ message: "error" });
  }
};


exports.avg_network = async (req, res) => {
  try {
    const today = new Date();
    const endDate = new Date(today);
    const startDate = new Date(today);

    const averagePowers = [];

    for (let i = 0; i < 7; i++) {
      startDate.setDate(today.getDate() - i);
      startDate.setHours(0, 0, 0, 0);

      endDate.setDate(today.getDate() - i);
      endDate.setHours(23, 59, 59, 999);

      const data = await Device_history_table.findAll({
        where: {
          createdAt: {
            [Op.between]: [startDate, endDate],
          },
        },
        attributes: [
          [Sequelize.fn("count", Sequelize.col("id")), "data_count"],
          [Sequelize.literal("DATE(\"createdAt\")"), "day"],
        ],
        group: [Sequelize.literal("DATE(\"createdAt\")")],
      });

      averagePowers.push(data[0]);
    }

    return res.status(200).json(averagePowers);
  } catch (error) {
    console.log(error);
    res.status(500).json({ message: "error" });
  }
};
