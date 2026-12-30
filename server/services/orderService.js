const Order = require('../models/Order');
const Cart = require('../models/Cart');

exports.createOrder = async (userId, payload) => {
  const cart = await Cart.findOne({ user: userId }).populate('items.product');
  if (!cart?.items.length) throw new Error('Cart is empty');
  const items = cart.items.map((item) => ({
    product: item.product._id,
    name: item.product.name,
    image: item.product.images?.[0]?.url,
    quantity: item.quantity,
    price: item.product.price,
    size: item.size,
    color: item.color,
  }));
  const subtotal = items.reduce((sum, item) => sum + item.price * item.quantity, 0);
  const shipping = subtotal >= 1500 ? 0 : 99;
  const total = payload.total || subtotal + shipping;
  const order = await Order.create({
    user: userId,
    items,
    shippingAddress: payload.shippingAddress,
    paymentMethod: payload.paymentMethod,
    subtotal,
    shipping,
    total,
  });
  cart.items = [];
  await cart.save();
  return order;
};