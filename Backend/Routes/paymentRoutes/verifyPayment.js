const Stripe = require("stripe");
const stripe = Stripe(process.env.STRIPE_SECRET_KEY);
const db = require("../../config/config");
const { placeOrder } = require("../orderPage/placeOrder");
const { sendOrderEmail } = require("../emailConfig/emailConfig");

const verifyPayment = async (req, res) => {
  const { sessionId } = req.body;

  try {
    const session = await stripe.checkout.sessions.retrieve(sessionId, {
      expand: ["payment_intent.last_payment_error"], // <-- expand to get exact failure reason
    }); //Retrieves Stripe session by ID, expand gives detailed info about payment errors, if any.
    // console.log("🟢 Retrieved Stripe Session:", session);

    const metadata = session.metadata;
    const orderData = {
      cartItems: JSON.parse(metadata.cartItems || "[]"),
      paymentMethod: metadata.paymentMethod,
      userId: metadata.userId,
      address: JSON.parse(metadata.address),
      appliedCouponCode: metadata.appliedCouponCode || "",
      orderPrice: metadata.orderPrice,
      
    }; // Extracts metadata from Stripe session to reconstruct the order.

    if (session.payment_status === "paid") {
      console.log("✅ Payment successful for session:", sessionId);
      const mockReq = { body: orderData };
      const mockRes = { status: () => ({ json: (data) => data }) };
      const orderResult = await placeOrder(mockReq, mockRes);
      console.log("📧 Sending email to:", orderData.address.email);
      // await sendOrderSMS(address.mobile, orderId, totalPrice, discountedPrice);
      await sendOrderEmail(orderData.address.email, orderResult.orderId, orderData.orderPrice, orderData.orderPrice);

      res.json({ success: true, orderId: orderResult.orderId });
    } 
 
    else {
      const declineReason =
        session.payment_intent?.last_payment_error?.message || "Payment failed";
      console.log("❌ Payment failed. Reason:", declineReason);
      orderData.failureReason = declineReason;
      const failedOrderData = { ...orderData, orderStatus: 2 };
      console.log("⚠️ Failed order data to insert:", failedOrderData);
      const mockReq = { body: failedOrderData };
      const mockRes = { status: () => ({ json: (data) => data }) };
      const orderResult = await placeOrder(mockReq, mockRes);

      res.status(400).json({success: false, reason: declineReason, orderId: orderResult.orderId,});
    }
  } catch (err) {
    console.error("Verify Payment Error:", err);
    res.status(500).json({
      success: false,
      error: err.message || "Stripe session retrieval failed",
    });
  }
};

module.exports = { verifyPayment };







   // else if (session.payment_status === "unpaid") {
    //   const declineReason =
    //     session.payment_intent?.last_payment_error?.message ||
    //     "Payment was not completed";
    //   console.log("⚠️ Payment unpaid. Reason:", declineReason);

    //   orderData.failureReason = declineReason;
    //   const failedOrderData = { ...orderData, orderStatus: 2 };

    //   const mockReq = { body: failedOrderData };
    //   const mockRes = { status: () => ({ json: (data) => data }) };
    //   const orderResult = await placeOrder(mockReq, mockRes);

    //   return res.status(400).json({
    //     success: false,
    //     reason: declineReason,
    //     orderId: orderResult.orderId,
    //   });
    // } 