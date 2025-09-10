const {
  Address,
  site_table,
  Province,
  District,
  SubDistrict,
} = require("../models");
const aamodel = async () => {
  const model = await Address.findOne({
    where: { address_table_uuid: "64c273f2-7090-498d-a11d-d72896daa22b" },
    include: site_table,
  });
  //  model.addSite_table(3)
};
aamodel();
exports.index = async (req, res) => {
  try {
    const data = await Address.findAll({
      include: [
        {
          model: Province,
          as: "province",
        },
        {
          model: District,
          as: "district",
        },
        {
          model: SubDistrict,
          as: "subdistrict",
        },
        {
          model: site_table,
          // as: 'province',
        },
        // {site_table}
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
      address_info,
      province_table_uuid,
      district_table_uuid,
      sub_district_table_uuid,
      ref_uuid,
      ref_type,
      id,
    } = req.body;

    const model = await new Address();
    model.address_info = address_info;
    model.province_table_uuid = province_table_uuid;
    model.district_table_uuid = district_table_uuid;
    model.sub_district_table_uuid = sub_district_table_uuid;
    model.addSite_table(id);
    // model.ref_uuid = ref_uuid;
    // model.ref_type = ref_type;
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
    const data = await Address.findOne({
      where: { address_table_uuid: id },
      include: site_table,
    });
    return res.status(200).json(data);
  } catch (error) {
    console.log(error);
    return res.status(500).send({ message: "error" });
  }
};

exports.update = async (req, res) => {
  console.log("req.body :>> ", req.body);
  try {
    const { address_table_uuid } = req.params;
    const {
      address_info,
      province_table_uuid,
      district_table_uuid,
      sub_district_table_uuid,
      ref_uuid,
      ref_type,
      id,
    } = req.body;
    const model = await Address.findOne({
      where: { address_table_uuid },
      include: site_table,
    });

    if (model) {
      model.address_info = address_info;
      model.province_table_uuid = province_table_uuid;
      model.district_table_uuid = district_table_uuid;
      model.sub_district_table_uuid = sub_district_table_uuid;
      model.ref_uuid = ref_uuid;
      model.ref_type = ref_type;
      model.changed("updatedAt", true);
      model.updatedAt = new Date();

      // ลบข้อมูลที่มีในตำแหน่ง 0
      if (model.site_tables[0]) {
        await model.removeSite_table(model.site_tables[0]);
      }

      // เพิ่ม site_tables ใหม่
      if (id) {
        await model.addSite_table(id);
      }

      if (await model.save()) {
        return res.status(200).send({ message: "success" });
      } else {
        return res.status(200).send({ message: "failed" });
      }
    } else {
      return res.status(404).send({ message: "Address not found" });
    }
  } catch (error) {
    console.log(error);
    return res.status(500).send({ message: "error" });
  }
};

exports.destroy = async (req, res) => {
  try {
    const { id } = req.params;
    const model = await Address.findOne({
      where: { address_table_uuid: id },
      include: site_table,
    });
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
