//For SMS
const { sendOrderSMS } = require("../smsConfig/sms");
const { sendOrderEmail } = require("../emailConfig/emailConfig");
const db = require("../../config/config");

const placeOrder = async (req, res) => {
  const trx = await db.transaction();
  try {
    const { cartItems, paymentMethod, userId, address, appliedCouponCode } =
      req.body;

    if (!cartItems || !cartItems.length || !paymentMethod || !userId || !address) 
    {
      await trx.rollback();
      return res.status(400).json({ message: "Missing required fields" });
    }

    const [{ maxId }] = await trx("orders").max("orderId as maxId");
    const orderId = maxId ? maxId + 1 : 1;

    let totalPrice = 0;
    cartItems.forEach((item) => (totalPrice += item.price * item.quantity));

    let coupon_id = null;
    let coupon_applied = "No";
    let discount_percent = 0;
    let discountedPrice = totalPrice;

    // Validate applied coupon
    if (appliedCouponCode) 
    {
      const normalizedCode = appliedCouponCode.trim().toUpperCase();
      const coupon = await trx("coupons")
        .whereRaw("UPPER(code) = ?", [normalizedCode])
        .andWhere("is_active", 1)
        .first();
      if (!coupon) {
        await trx.rollback();
        return res.status(400).json({ message: "Invalid or inactive coupon" });
      }

      const today = new Date().toISOString().slice(0, 10);
      if (new Date(coupon.expiry_date) < new Date(today)) {
        await trx.rollback();
        return res.status(400).json({ message: "Coupon expired" });
      }

      // Apply discount
      coupon_id = coupon.id;
      coupon_applied = "Yes";
      discount_percent = coupon.discount_percent;
      discountedPrice = totalPrice - (totalPrice * discount_percent) / 100;
      console.log("✅ Coupon applied:", {
        coupon_applied,
        coupon_id,
        discountedPrice,
      });
    }

    let firstInsertedId = null;

    for (const [index, item] of cartItems.entries()) {
      const [insertedId] = await trx("orders").insert({
        orderId,
        productId: item.menu_id,
        quantity: item.quantity,
        unitPrice: item.price,
        price: item.price * item.quantity,
        totalPrice,
        discountedPrice:
          coupon_applied === "Yes" ? Number(discountedPrice) : null,
        paymentMethod,
        orderStatus:
          req.body.orderStatus !== undefined
            ? req.body.orderStatus
            : paymentMethod === "cod"
            ? 0
            : 1,
        userId,
        failureReason: req.body.failureReason || null,
        coupon_id, // optional if you want to save coupon reference
        coupon_applied, // "Yes" / "No"
      });

      if (index === 0) {
        firstInsertedId = insertedId;
      }
    }

    await trx("orderAddress").insert({
      orderRefId: firstInsertedId,
      address_line1: address.streetAddress,
      address_line2: address.landmark || "",
      city: address.city,
      pincode: address.pincode,
    });

    await trx.commit();

if (paymentMethod === "cod" || req.body.orderStatus === 1) {
      // await sendOrderSMS(address.mobile, orderId, totalPrice, discountedPrice);
      await sendOrderEmail(address.email, orderId, totalPrice, discountedPrice);
    }

    return res.status(201).json({
      success: true,
      message: "Order placed successfully!",
      orderId,
      totalPrice, // Actual Price
      discountedPrice: (totalPrice - (totalPrice * discount_percent) / 100).toFixed(2),
    });
  } 

  catch (error) {
    await trx.rollback();
    console.error("❌ Order Error:", error);
    res.status(500).json({ message: "Failed to place order" });
  }
};

module.exports = { placeOrder };
