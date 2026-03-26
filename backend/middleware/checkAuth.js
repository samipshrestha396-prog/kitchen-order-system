import jwt from "jsonwebtoken";
import User from "../modules/User.js";

const checkAuth = async (req, res, next) => {
  try {
    const token = req.cookies.jwt;
  
    if (!token) return res.status(401).send({ error: "Please Login first! Thank you!" });
    const { _id } = jwt.verify(token, "myjwtkey");
    const user = await User.findById(_id);
    if (!user) return res.status(404).send({ error: "user not found" });
    req.user = {
      _id: user._id,
      name: user.name,
      surname: user.surname,
      email: user.email,
      phone: user.phone,
      isAdmin: user.isAdmin,
    };
    next();
  } catch (err) {
    console.log(err.message);
  }
};
export default checkAuth;
