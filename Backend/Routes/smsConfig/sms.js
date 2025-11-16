// Backend/Routes/twilio/smsService.js
const client = require("./twilioSetup");
const sendOrderSMS = async (toPhone, orderId, totalPrice, discountedPrice) => {
  const orderTotal = discountedPrice !== null ? discountedPrice : totalPrice;
  try {
    await client.messages.create({
      body: `Heyy! Your order #${orderId} has been placed successfully. Total: ₹${orderTotal}`,
      from: process.env.TWILIO_PHONE_NUMBER ,
      to: toPhone,
    });
    console.log("📩 SMS sent successfully to", toPhone);
  } catch (err) {
    console.error("❌ Failed to send SMS:", err);
  }
};

module.exports = { sendOrderSMS };