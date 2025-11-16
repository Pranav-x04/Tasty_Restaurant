const nodemailer = require("nodemailer");

const credentials = nodemailer.createTransport({ // createTransport is 
  service: "gmail",
  auth: {
    user: process.env.EMAIL_USER, // your gmail id
    pass: process.env.EMAIL_PWD, // app password
  },
});

async function sendOrderEmail(toEmail, orderId, totalPrice, discountedPrice) {
    const orderTotal = discountedPrice !== null ? discountedPrice : totalPrice;
  try {
    const info = await credentials.sendMail
    ({
      from: `"Restaurant App" <${process.env.EMAIL_USER}>`,
      to: toEmail,
      subject: "Heyy! Order Placed Successfully",
      html: `
        <div style="font-family: 'Segoe UI', Tahoma, Geneva, Verdana, sans-serif; color: #333; max-width: 600px; margin: auto; border: 2px solid #ff6f00; border-radius: 12px; padding: 20px; background: #fff7e6;">
          <h1 style="color: #ff6f00; text-align: center;">🍴 Order Confirmed! 🍴</h1>
          <p style="font-size: 1.1em;">Hello foodie! Your order <b>#${orderId}</b> is all set to delight your taste buds!</p>
          <p style="font-size: 1.1em;">💰 <b>Total Amount:</b> ₹${orderTotal}</p>
          <p style="font-size: 1.1em;">ve prepared it with ❤️ and can’t wait for you to enjoy every bite!</p>
          <div style="text-align: center; margin: 20px 0;">
            <span style="display: inline-block; background: #ff6f00; color: #fff; padding: 10px 20px; border-radius: 8px; font-weight: bold;">Enjoy your Food! 😋</span>
          </div>
          <hr style="border: 1px dashed #ff6f00;">
          <p style="font-size: 0.9em; color: #666; text-align: center;">Thank you for choosing us. Keep enjoying tasty moments! 🍔🍕🍟</p>
        </div>
      `,
    });

    console.log("📧 Email sent:", info.messageId);
  } catch (error) {
    console.error("❌ Email error:", error);
  }
}

module.exports = { sendOrderEmail };