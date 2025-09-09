import { Schema, model } from 'mongoose';
import { IOrder, IOrderItem } from '../types';

const orderItemSchema = new Schema<IOrderItem>({
menuItemId: {
type: Schema.Types.ObjectId,
ref: 'MenuItem',
required: true
},
menuItemName: {
type: String,
required: true
},
quantity: {
type: Number,
required: true,
min: 1
},
basePrice: {
type: Number,
required: true,
min: 0
},
addOns: [{
addOnId: {
type: Schema.Types.ObjectId,
ref: 'AddOn'
},
addOnName: String,
price: Number
}],
totalPrice: {
type: Number,
required: true,
min: 0
}
});

const orderSchema = new Schema<IOrder>({
restaurantId: {
type: Schema.Types.ObjectId,
ref: 'User',
required: true
},
customerPhone: {
type: String,
required: true,
trim: true
},
customerName: {
type: String,
trim: true
},
items: [orderItemSchema],
subtotal: {
type: Number,
required: true,
min: 0
},
tax: {
type: Number,
default: 0
},
total: {
type: Number,
required: true,
min: 0
},
notes: {
type: String,
trim: true
}
}, {
timestamps: true
});

const Order = model<IOrder>('Order', orderSchema);
export default Order;
