const {
  Issue_history_table,
  Device_table,
  Issue_type_table,
  site_table,
  Device_history_table,
  Address,
  District,
} = require("../models");
const { Sequelize, Op, sequelize } = require("sequelize");
exports.index = async (req, res) => {
  try {
    const data = await Issue_history_table.findAll({
      include: [
        {
          model: Issue_type_table,
        },
        {
          model: Device_table,
        },
        {
          model: site_table,
          include: [
            {
              model: Address,
              include: [
                {
                  model: District,
                  as: "district",
                },
              ],
            },
          ],
        },
        {
          model: Issue_type_table,
        },
      ],
    });
    return res.status(200).json(data);
  } catch (error) {
    console.log(error);
    return res.status(500).send({ message: "error" });
  }
};

exports.store = async (req, res) => {
  try {
    const {
      issue_type_table_uuid,
      device_history_table_uuid,
      site_table_uuid,
      description,
    } = req.body;
    const model = await new Issue_history_table();
    model.issue_type_table_uuid = issue_type_table_uuid;
    model.device_history_table_uuid = device_history_table_uuid;
    model.site_table_uuid = site_table_uuid;
    model.description = description;
    if (await model.save()) {
      return res.status(200).send({ message: "success" });
    } else {
      return res.status(200).send({ message: "failed" });
    }
  } catch (error) {
    console.log(error);
    return res.status(500).send({ message: "error" });
  }
};

exports.find = async (req, res) => {
  try {
    const { id } = req.params;
    const data = await Issue_history_table.findOne({ where: { id } });
    return res.status(500).json(data);
  } catch (error) {
    console.log(error);
    return res.status(500).send({ message: "error" });
  }
};

exports.update = async (req, res) => {
  try {
    const {
      id,
    } = req.params;
    const {       
      description,
      updatedate,
      updateby,
      status
    } = req.body
    const model = await Issue_history_table.findOne({ where: { issue_history_table_uuid:id } });
    model.description = description;
    model.updatedate = updatedate;
    model.updateby = updateby;
    model.status = status;
    if (await model.save()) {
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
    const model = await location.findOne({ where: { id } });
    if (await model.destroy()) {
      return res.status(200).send({ message: "success" });
    } else {
      return res.status(200).send({ message: "failed" });
    }
  } catch (error) {
    console.log(error);
    return res.status(500).send({ message: "error" });
  }
};
const checkEvery12Hours = async () => {
  const currentDate = new Date(); // เวลาปัจจุบัน
const year = currentDate.getFullYear(); // ปีปัจจุบัน
const month = String(currentDate.getMonth() + 1).padStart(2, '0'); // เดือนปัจจุบัน (เพิ่ม 1 เพื่อให้เริ่มนับเดือนจาก 1)
const day = String(currentDate.getDate()).padStart(2, '0'); // วันที่ปัจจุบัน
const hours = String(currentDate.getHours()).padStart(2, '0'); // ชั่วโมงปัจจุบัน
const minutes = String(currentDate.getMinutes()).padStart(2, '0'); // นาทีปัจจุบัน
const seconds = String(currentDate.getSeconds()).padStart(2, '0'); // วินาทีปัจจุบัน
const formattedDateTime = `${year}-${month}-${day} ${hours}:${minutes}:${seconds}`;
console.log('formattedDateTime :>> ', formattedDateTime);
  try {
    // ดึงข้อมูลทั้งหมดจากตาราง Device_table
    const data = await Device_table.findAll({
      include: [
        {
          model: site_table,
        },
      ],
    });
    // const data_history = await Device_history_table.findAll()

    // ดึงข้อมูลล่าสุดของแต่ละ device_table_uuid โดยอิงจาก createdAt

    const data_issue_type = await Issue_type_table.findAll();
    const filteredCriticalData = data.filter((item) => {
      return item.cam_voltage >= 240;
    });
    const issue_type_over_voltage = data_issue_type.filter((item) => {
      return item.issue_code == "2";
    });
    // Check critical data first
    for (const item of filteredCriticalData) {
      // Process critical data
      const { device_history_table_uuid, description, uuid, site_tables, id } =
        item;
      const site_table_uuids = site_tables.map((site) => site.id);

      const latestDataPerDevice = await Device_history_table.findAll({
        attributes: [
          "id",
          "device_table_uuid",
          [Sequelize.fn("MAX", Sequelize.col("createdAt")), "latest"],
        ],
        where: {
          device_table_uuid: id,
        },
        group: ["device_table_uuid", "id"],
        order: [[Sequelize.fn("MAX", Sequelize.col("createdAt")), "DESC"]],
      });

      if (latestDataPerDevice.length > 0) {
        const model = await new Issue_history_table();
        model.issue_type_table_uuid =
          issue_type_over_voltage[0].issue_type_table_uuid;
        model.description = description;
        model.device_table_uuid = id;
        model.device_history_table_uuid = latestDataPerDevice[0].id;
        model.site_table_uuid = parseInt(site_table_uuids);
        model.updatedate = formattedDateTime;
        model.status = "รอยืนยัน";

        if (await model.save()) {
          console.log("Critical data saved successfully");
        } else {
          console.log("Failed to save critical data");
        }
      } else {
        console.log("No matching data found for device ID:", id);
      }
    }

    // Continue with the rest of the data
    const filteredHourData = data.filter((item) => {
      const updatedAt = item.updatedAt;
      const oneHourAgo = new Date(new Date() - 60 * 60 * 1000); // 1 ชั่วโมงที่ผ่านมา
      return updatedAt > oneHourAgo;
    });

    const issue_type_network = data_issue_type.filter((item) => {
      return item.issue_code == "1";
    });

    for (const item of filteredHourData) {
      const { description, site_tables, id } =
        item;

      const latestDataPerDevice = await Device_history_table.findAll({
        attributes: [
          "id",
          "device_table_uuid",
          [Sequelize.fn("MAX", Sequelize.col("createdAt")), "latest"],
        ],
        where: {
          device_table_uuid: id,
        },
        group: ["device_table_uuid", "id"],
        order: [[Sequelize.fn("MAX", Sequelize.col("createdAt")), "DESC"]],
      });

      const site_table_uuids = site_tables.map((site) => site.id);

      if (latestDataPerDevice.length > 0) {
        const model = await new Issue_history_table();
        model.issue_type_table_uuid = issue_type_network[0].issue_type_table_uuid;
        model.description = description;
        model.device_table_uuid = id;
        model.site_table_uuid = parseInt(site_table_uuids);
        model.device_history_table_uuid = latestDataPerDevice[0].id;
        model.updatedate = formattedDateTime;
        model.status = "รอยืนยัน";

        if (await model.save()) {
          console.log("Data saved successfully");
        } else {
          console.log("Failed to save data");
        }
      }
    }
  } catch (error) {
    console.error(error);
  }
};

setInterval(checkEvery12Hours, 12 * 60 * 60 * 1000); // 12 ชั่วโมง
// setInterval(checkEvery12Hours, 0.1 * 60 * 1000);

exports.findIssueHasDevice = async (req, res) => {
  try {
    const id = req.params.id;
    const device = await Issue_history_table.findOne({
      include: [
        {
          model: site_table,
          include: [
            {
              model: Address,
              include: [
                {
                  model: District,
                  as: "district",
                },
              ],
            },
          ],
        },
        {
          model: Device_history_table,
        },
        {
          model: Issue_type_table,
        },
      ],
      where: { issue_history_table_uuid: id },
    });

    return res.send(device);
  } catch (error) {
    console.log(error);
  }
};

exports.findIssueHasDevice = async (req, res) => {
  try {
    const id = req.params.id;
    const device = await Issue_history_table.findOne({
      include: [
        {
          model: site_table,
          include: [
            {
              model: Address,
              include: [
                {
                  model: District,
                  as: "district",
                },
              ],
            },
          ],
        },
        {
          model: Device_history_table,
        },
        {
          model: Issue_type_table,
        },
      ],
      where: { issue_history_table_uuid: id },
    });
    return res.send(device);
  } catch (error) {
    console.log(error);
  }
};

exports.countIssueNamesLastSevenDays = async (req, res) => {
  const { id } = req.params;
  const data = await Issue_history_table.findOne({
    where: { issue_history_table_uuid: id },
  })
  try {
    const sevenDaysAgo = new Date();
    sevenDaysAgo.setDate(sevenDaysAgo.getDate() - 7);

    const issuesCount = await Issue_history_table.findAll({
      attributes: [
        'device_table_uuid',
        [Sequelize.literal('DATE(updatedate)'), 'issue_date'], // เพิ่มวันที่เป็น attribute เพื่อใช้ในการแบ่งกลุ่ม
        [Sequelize.fn('COUNT', Sequelize.literal('CASE WHEN "Issue_type_table"."issue_name" = \'Over voltage\' THEN 1 END')), 'count_electric_issue'],
        [Sequelize.fn('COUNT', Sequelize.literal('CASE WHEN "Issue_type_table"."issue_name" = \'Network lost\' THEN 1 END')), 'count_network_lost'],
      ],
      include: [
        {
          model: Issue_type_table,
          attributes: [],
          required: true,
        },
      ],
      where: {
        device_table_uuid: data.device_table_uuid, 
        updatedate: {
          [Op.gte]: sevenDaysAgo,
        },
      },
      group: ['device_table_uuid', Sequelize.literal('DATE(updatedate)')], // แบ่งกลุ่มตามอุปกรณ์และวันที่
    });

    return res.status(200).json(issuesCount);
  } catch (error) {
    console.log(error);
    return res.status(500).send({ message: 'Error' });
  }
};

exports.latest = async (req, res) => {
  try {
    const latestIssues = await Issue_history_table.findAll({
      attributes: [
        'device_table_uuid',
        [Sequelize.fn('max', Sequelize.col('updatedate')), 'latest_updatedate'],
      ],
      raw: true,
      group: ['device_table_uuid'],
    });
    
    // จัดรูปแบบข้อมูลใหม่เพื่อเก็บข้อมูลล่าสุดของแต่ละ device_table_uuid
    const latestByDevice = {};
    latestIssues.forEach((issue) => {
      const { device_table_uuid, latest_updatedate } = issue;
      latestByDevice[device_table_uuid] = latest_updatedate;
    });
    const filteredDataLa = await Promise.all(Object.keys(latestByDevice).map(async deviceUUID => {
      const latestDate = latestByDevice[deviceUUID];
      const data = await Issue_history_table.findOne({
        include: [
          {
            model: Issue_type_table,
          },
          {
            model: Device_table,
          },
          {
            model: site_table,
            include: [
              {
                model: Address,
                include: [
                  {
                    model: District,
                    as: 'district',
                  },
                ],
              },
            ],
          },
          {
            model: Issue_type_table,
          },
        ],
        where: {
          device_table_uuid: deviceUUID,
          updatedate: latestDate, 
        },
      });
    
      return data;
    }));
    return res.status(200).json(filteredDataLa);
  } catch (error) {
    console.log(error);
    return res.status(500).send({ message: "error" });
  }
};

exports.countIssueNamesLastSixMonth = async (req, res) => {
  const { id } = req.body;
  try {
    const sixMonthAgo = new Date();
    sixMonthAgo.setMonth(sixMonthAgo.getMonth() - 6);
    const year = sixMonthAgo.getFullYear();
    let month = (sixMonthAgo.getMonth() + 1).toString().padStart(2, '0');
    let day = sixMonthAgo.getDate().toString().padStart(2, '0');
    const formattedDate = `${year}-${month}-${day}`;
    if (id !== undefined && id != "") {
      issuesCount = await Issue_history_table.findAll({
        include: [
          {
            model: Issue_type_table,
            required: true,
          },
          {
            model: site_table,
            required: true,
            include: [
              {
                model: Address,
                required: true,
                where: {
                  district_table_uuid: id
                },
                include: [
                  {
                    model: District,
                    as: 'district',
                    required: true,
                  },
                ],
              },
            ],
          },
        ],
        where: {
          updatedate: {
            [Op.gte]: formattedDate,
          },
          
        },
      });
    } else {
      issuesCount = await Issue_history_table.findAll({
        include: [
          {
            model: Issue_type_table,
            required: true,
          },
          {
            model: site_table,
            required: true,
            include: [
              {
                model: Address,
                required: true,
                include: [
                  {
                    model: District,
                    as: 'district',
                    required: true,
                  },
                ],
              },
            ],
          },
        ],
        where: {
          updatedate: {
            [Op.gte]: formattedDate,
          },
          
        },
      });
    }

    const sixMonthsAgo = new Date();
    sixMonthsAgo.setMonth(sixMonthsAgo.getMonth() - 6);
    
    const filteredIssues = issuesCount.filter(item => {
      const updatedDate = new Date(item.updatedate);
      return updatedDate >= sixMonthsAgo;
    });
    
    const monthlyCounts = [];
    filteredIssues.forEach(item => {
      const updatedDate = new Date(item.updatedate);
      const issueMonth = updatedDate.getMonth() + 1; 
      const issueName = item.Issue_type_table.issue_name;
    
      if (!monthlyCounts[issueMonth]) {
        monthlyCounts[issueMonth] = {
          count_electric_issue: 0,
          count_network_lost: 0,
          issueMonth: `${issueMonth}`,
        };
      }
    
      if (issueName === 'Over voltage') {
        monthlyCounts[issueMonth].count_electric_issue++;
      } else if (issueName === 'Network lost') {
        monthlyCounts[issueMonth].count_network_lost++;
      }
    });
    
    // เลือกเฉพาะ 6 เดือนล่าสุด
    const lastSixMonthsCounts = monthlyCounts
    .filter(item => item !== null)
    .slice(-6);
  
  return res.status(200).json(lastSixMonthsCounts);
  } catch (error) {
    console.log(error);
    return res.status(500).send({ message: 'Error' });
  }
};