import mongoose, { Mongoose } from "mongoose";

const orderSchema = new mongoose.Schema(
  {
    user: {
      type: mongoose.Schema.Types.ObjectId,
      required: true,
      ref: "User",
    },
    orderItems: [
      {
        name: { type: String, required: true, minLength: 3, maxlength: 30 },
        price: { type: Number, required: true, default: 0 },
        category: { type: String, required: true },
        qty: { type: Number, required: true, min: 1 },
        notes: { type: String, maxlength: 50 },
        itemId: {
          type: mongoose.Schema.Types.ObjectId,
          required: true,
          ref: "Menu",
        },
      },
    ],

    tableNumber: { type: Number, required: true },
    status: {
      type: String,
      enum: ["pending", "cooking", "served", "cancelled"],
      default: "pending",
    },
    totalPrice: { type: Number, required: true, default: 0 },
    createdAt: { type: Date, default: Date.now },
    cancelledAt: { type: Date },
    cancelledBy: { type: mongoose.Schema.Types.ObjectId, ref: "User" },
  },
  { timestamps: true },
);

const Order = mongoose.model("Order", orderSchema);
export default Order;
