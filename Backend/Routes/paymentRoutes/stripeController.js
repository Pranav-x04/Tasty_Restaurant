const Stripe = require("stripe");
const stripe = Stripe(process.env.STRIPE_SECRET_KEY);
const db = require("../../config/config");

const stripePayment = async (req, res) => {
  const { cartItems, paymentMethod, userId, address, appliedCouponCode, orderPrice} = req.body;

  try {
    // Calculate total amount
const totalAmount = cartItems.reduce((sum, item) => sum + item.price * item.quantity, 0);

// Use discounted order price if coupon applied, else totalAmount
const amount = appliedCouponCode ? orderPrice : totalAmount;

// Prepares line items for Stripe checkout
// Each item price is proportionally discounted if coupon applied
const discountFactor = appliedCouponCode ? orderPrice / totalAmount : 1;

const line_items = cartItems.map((item) => ({
  price_data: {
    currency: "inr",
    product_data: { name: item.name },
    unit_amount: Math.round(item.price * discountFactor * 100), // Stripe expects smallest currency unit
  },
  quantity: item.quantity,
}));

    //Creates the Stripe checkout session:
    const session = await stripe.checkout.sessions.create({
      payment_method_types: ["card"],
      line_items,
      mode: "payment",
      success_url: `${process.env.FRONTEND_URL}/checkout?session_id={CHECKOUT_SESSION_ID}`,
      cancel_url: `${process.env.FRONTEND_URL}/checkout?session_id={CHECKOUT_SESSION_ID}`,
      metadata: {
        userId,
        paymentMethod,
        address: JSON.stringify(address),
        orderPrice: amount,
        appliedCouponCode: appliedCouponCode || "",
        cartItems: JSON.stringify(
          cartItems.map((item) => ({
            menu_id: item.menu_id,
            quantity: item.quantity,
            price: item.price,
          }))
        ),
       
      },
    });
    // Returns session Id
    res.json({ id: session.id });
  } catch (err) {
    console.error("Stripe Error:", err);
    res.status(500).json({ error: "Failed to create Stripe session" });
  }
};

module.exports = { stripePayment };
