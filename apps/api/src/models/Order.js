import mongoose from 'mongoose';

const OrderItemSchema = new mongoose.Schema(
  {
    productId: { type: String, default: '' },
    priceId: { type: String, required: true },
    name: { type: String, default: '' },
    quantity: { type: Number, required: true, min: 1 },
    price: { type: Number, default: 0 },
    packaging: {
      type: String,
      enum: ['standard', 'gift'],
      default: 'standard',
    },
  },
  { _id: false },
);

const OrderSchema = new mongoose.Schema(
  {
    stripeSessionId: {
      type: String,
      required: true,
      unique: true,
    },
    status: {
      type: String,
      enum: ['pending', 'paid', 'cancelled'],
      default: 'pending',
    },
    customer: {
      name: { type: String, default: '' },
      surname: { type: String, default: '' },
      email: { type: String, required: true },
      phone: { type: String, default: '' },
      comment: { type: String, default: '' },
    },
    items: {
      type: [OrderItemSchema],
      required: true,
    },
    totalAmount: {
      type: Number,
      default: 0,
    },
  },
  { timestamps: true },
);

export const OrderModel = mongoose.model('Order', OrderSchema);
