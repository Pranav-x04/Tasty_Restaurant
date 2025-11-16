const authenticateToken = require('../Middleware/authenticateToken');
const express = require("express");
const router = express.Router();
require('dotenv').config();


//Files Import
const {deleteReservation} = require('./reservationRoutes/deleteReservations');
const {updateReservation} = require('./reservationRoutes/updateReservations');
const {getReservations} = require('./reservationRoutes/getReservations');
const {insertReservation} = require('./reservationRoutes/insertReservations');
const {loginUser} = require("./authRoutes/login");
const {registerUser} = require("./authRoutes/signUp");
const {getUserProfile, updateUserProfile} = require("./profileRoutes/profileSettings");
const {addMenu}=require("./menuRoutes/postMenu");
const {getMenu}=require("./menuRoutes/getMenu");
const {updateMenu}=require("./menuRoutes/updateMenu");
const {deleteMenu} = require("./menuRoutes/deleteMenu");
const {getMenuQuery}=require('./menuRoutes/menuQueries/getMenuQuery');
const{ addToCart, getCart, removeItem, clearCart, incrementItem, decrementItem } =require('./cartPage/cartController');
const { placeOrder } = require("./orderPage/placeOrder");
const { stripePayment } = require("./paymentRoutes/stripeController");
const{ verifyPayment } = require("./paymentRoutes/verifyPayment");
const { isAdmin, getCoupons, createCoupon, updateCoupon, deleteCoupon, validateCoupon } = require("./couponRoutes/couponRoutes");




//Table Reservations:
router.post("/insertReservations", authenticateToken, insertReservation);
router.post("/getTableReservations", authenticateToken, getReservations);
router.put("/updateReservation", authenticateToken, updateReservation);
router.delete("/deleteReservation", authenticateToken, deleteReservation);


//LOGIN & SIGN UP:
router.post("/registerUser", registerUser);
router.post("/loginUser", loginUser);


//Profile Dashboard:
router.post("/getUserProfile", getUserProfile);
router.put("/updateUserProfile", updateUserProfile);


//Menu
router.post("/addMenu",authenticateToken,addMenu);
router.get('/getMenu', getMenu);
router.put("/updateMenu",authenticateToken, updateMenu );
router.delete("/deleteMenu", authenticateToken,deleteMenu);


//Menu Filter
router.post('/getMenuQuery', getMenuQuery);

//Cart Control
router.post('/addToCart',authenticateToken,addToCart);
router.post('/getCart',authenticateToken,getCart);
router.put('/incrementItem', authenticateToken, incrementItem);
router.put('/decrementItem',authenticateToken,decrementItem)
router.delete('/removeCartItem',authenticateToken,removeItem);
router.delete('/clearCart',authenticateToken,clearCart);
router.post("/placeOrder", authenticateToken, placeOrder);

//Payment
router.post("/stripePayment", authenticateToken, stripePayment);
router.post("/verifyPayment",authenticateToken,verifyPayment);

//Coupon 
router.post("/createCoupon", authenticateToken, isAdmin, createCoupon);
router.put("/updateCoupon", authenticateToken, isAdmin, updateCoupon);
router.delete("/deleteCoupon", authenticateToken, isAdmin, deleteCoupon);
router.get("/getCoupons",authenticateToken, isAdmin, getCoupons);

// User validate coupon route
router.post("/validateCoupon", validateCoupon);

module.exports = router;
