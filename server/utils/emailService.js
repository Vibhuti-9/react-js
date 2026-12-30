exports.sendOrderEmail = async (to, order) => {
  if (!process.env.SMTP_HOST) return;
  console.log(`Order confirmation prepared for ${to}: ${order._id || order.id}`);
};