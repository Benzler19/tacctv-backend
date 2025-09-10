const { location } = require("../models");

exports.index = async (req, res) => {
  try {
    const data = await location.findAll();
    return res.status(200).json(data);
  } catch (error) {
    console.log(error);
    return res.status(500).send({ message: "error" });
  }
};

exports.store = async (req, res) => {
  try {
    const { title } = req.body;
    const model = await new location();
    model.title = title;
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
    const data = await location.findOne({ where: { id } });
    return res.status(500).json(data);
  } catch (error) {
    console.log(error);
    return res.status(500).send({ message: "error" });
  }
};

exports.update = async (req, res) => {
  try {
    const { id } = req.params;
    const { title } = req.body;
    const model = await location.findOne({ where: { id } });
    model.title = title;
    model.changed("updatedAt", true);
    model.updatedAt = new Date();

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
        const {id} = req.params;
        const model = await location.findOne({where: {id}});
        if(await model.destroy()){
            return res.status(200).send({message: 'success'});
        }else{
            return res.status(200).send({message: 'failed'});
        }
    } catch (error) {
        console.log(error);
        return res.status(500).send({message: 'error'});
    }
}