import express from "express";
import {
  addItem,
  getItemById,
  getItems,
  deleteItem,
  updateItem,
  getItemByName,
} from "../controllers/menuController.js";
import checkAuth from "../middleware/checkAuth.js";
import checkAdmin from "../middleware/checkAdmin.js";

const router = express();

router.get("/", getItems);
router.get("/search", checkAuth, getItemByName);
router.get("/:id", checkAuth, getItemById);
router.post("/", checkAuth, checkAdmin, addItem);
router.put("/update/:id", checkAuth, checkAdmin, updateItem);
router.delete("/delete/:id", checkAuth, checkAdmin, deleteItem);

export default router;
