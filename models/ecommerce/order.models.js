import mongooes, { mongo } from 'mongoose';
import { Product } from './product.models';

const oderItemSchema = new mongooes.Schema({
  productId: {
    type: mongooes.Schema.Types.ObjectId,
    ref: 'Product',
  },
  quantity: {
    type: Number,
    required: true,
  },
});

const orderSchema = new mongooes.Schema(
  {
    orderPrice: {
      type: Number,
      required: true,
    },
    customer: {
      type: mongooes.Schema.Types.ObjectId,
      ref: 'User',
    },
    oderItems: {
      type: [oderItemSchema],
    },
    address: {
      type: String,
      required: true,
    },
    status: {
      type: String,
      enum: ['PENDING', 'CANCELLED', 'DELIVERED'],
      default: 'PENDING',
    },
  },

  { timestamps: true }
);

export const Order = mongooes.model('Order', orderSchema);
