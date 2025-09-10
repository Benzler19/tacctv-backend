const jwt = require("jsonwebtoken");

exports.verifytoken = (req, res, next) => {
  const token =
    req.body.token || req.query.token || req.headers["x-access-token"];
  if (!token) {
    console.log("token is require");
    return res.status(403).send({ message: "a token is reqired for authen" });
  }

  try {
    const decoded = jwt.verify(token, `${process.env.ACCESS_TOKEN_SECRET}`);
    req.user = decoded;
  } catch (err) {
    console.log("token invalid");
    return res.status(401).send({ message: "invalid token" });
  }

  return next();
};
