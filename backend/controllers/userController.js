import User from "../modules/User.js";
import bcrypt from "bcryptjs";
import generateToken from "../utils/generateToken.js";

const register = async (req, res) => {
  const { name, surname, email, password, phone, isAdmin } = req.body;
  const user = await User.findOne({ $or: [{ email }, { phone }] });
  if (user) return res.status(400).send({ error: "User already exists!" });
  //   const salt = await bcrypt.genSalt(10);
  //   const hashedPassword = await bcrypt.hash(password, salt);
  const registeredUser = await User.create({
    name,
    surname,
    email,
    password,
    phone,
    isAdmin,
  });
  res
    .status(201)
    .send({ message: "Registration completed successfully!", registeredUser });
};
const login = async (req, res) => {
  const { email, password, phone } = req.body;
  const user = await User.findOne({ $or: [{ email }, { phone }] });
  if (!user) return res.status(404).send({ error: "User not found!" });
  // const isMatched = await bcrypt.compare(password , user.password);
  const isMatched = await user.comparedPassword(password);
  if (!isMatched) return res.status(409).send({ error: "Incorrect password" });
  const token = generateToken(user._id, res);
  res.status(200).send({
    message: "Login Successfully!",
    user: {
      token,
      name: user.name,
      surname: user.surname,
      email: user.email,
      phone: user.phone,
      isAdmin: user.isAdmin,
    },
  });
};

const logout = async (req, res) => {
  res.clearCookie("jwt");
  res.status(200).send({ message: "Logout success!" });
};

const profile = async (req, res) => {
  const user = req.user;
  if (!user) return res.status(401).send({ error: "User not found" });
  res.status(200).send({ message: "profile details", user });
};

const updateProfile = async (req, res) => {
  const { name, surname, email, phone, password } = req.body;
  const userId = req.user._id;
  const user = await User.findById(userId);
  if (!user)
    return res.status(401).send({ error: "Please,Login first! Thank you" });

  user.name = name || user.name;
  user.surname = surname || user.surname;
  user.email = email || user.email;
  user.phone = phone || user.phone;
  if (password) {
    user.password = password;
  }
  await user.save();
  res.status(200).send({ message: "update successfully!" });
};

export { register, login, logout, profile, updateProfile };
