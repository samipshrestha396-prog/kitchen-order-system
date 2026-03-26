import mongoose from "mongoose";

const menuSchema = new mongoose.Schema({
  user: {
    type: mongoose.Schema.Types.ObjectId,
    required: true,
    ref: "User",
  },
  name: { type: String, required: true, minlength: 3, maxlength: 25 },
  price: { type: Number, required: true, default: 0 },
  category: { type: String, required: true, minlength: 3, maxlength: 15 },
  isAvailable: { type: Boolean, default: true },
});

const Menu = mongoose.model("Menu", menuSchema);

export default Menu;
