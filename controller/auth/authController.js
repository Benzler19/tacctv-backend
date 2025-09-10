const { user_table } = require("../../models");
const bcrypt = require("bcryptjs");
const jwt = require("jsonwebtoken");

exports.login = async (req, res) => {
  try {
    const { username, password } = req.body;
    if (!(username && password)) {
      res.status(400).send("All input is required");
    }
    const user = await user_table.findOne({ where: { username: username } });
    if (user && (await bcrypt.compare(password, user.password))) {
      const token = jwt.sign(
        { user_id: user.id, username },
        `${process.env.ACCESS_TOKEN_SECRET}`,
        { expiresIn: "2h" }
      );
      // tm = token;
      user.token = token;
    } else {
      return res.json({ message: "username or password invalid" });
    }
    return res.status(200).json({ user });
  } catch (error) {
    console.log(error);
    return res.status(200).send({ status: "error", message: error.message });
  }
};

exports.refreshToken = async (req, res) => {
  
}
