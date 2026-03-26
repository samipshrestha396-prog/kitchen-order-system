import mongoose, { Mongoose } from "mongoose";

const orderSchema = new mongoose.Schema({
  user: {
    type: mongoose.Schema.Types.ObjectId,
    required: true,
    ref: "User",
  },
  items: [
    {
      menuItem: {
        type: mongoose.Schema.Types.ObjectId,
        required: true,
        ref: "Menu",
      },
      qty: { type: Number, required: true , min:1 },
      notes: { type: String, maxlength: 50 },
    },
  ],

  tableNumber: { type: Number, required: true },
  status: {
    type: String,
    required: true,
    enum: ["pending", "cooking", "served", "cancelled"],
    default: "pending",
  },
  totalPrice: { type: Number, required: true,default:0 },
  createdAt: { type: Date, default: Date.now },
});

const Order = mongoose.model("Order" , orderSchema);
export default Order;
