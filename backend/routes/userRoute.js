import {
  login,
  logout,
  profile,
  register,
  updateProfile,
} from "../controllers/userController.js";
import express from "express";
import checkAuth from "../middleware/checkAuth.js";

const router = express();

router.post("/register", register);
router.post("/login", login);
router.post("/logout", logout);
router.get("/profile", checkAuth, profile);
router.put("/updateProfile", checkAuth, updateProfile);

export default router;
