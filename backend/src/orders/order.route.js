const express = require('express');
const { createAOrder, GetOrdersByEmail, updateOrder, cancelOrder, getAllOrders, updateOrderStatus, bulkUpdateOrderStatus } = require('./order.controller');
const verifyAdminToken = require('../middleware/verifyAdminToken');
const verifyUserToken = require('../middleware/verifyUserToken');

const router = express.Router();

// Admin routes (đặt trước để tránh conflict)
router.get("/", verifyAdminToken, getAllOrders); // Get all orders (Admin only)
router.patch("/bulk-update", verifyAdminToken, bulkUpdateOrderStatus); // Bulk update order status (Admin only)
router.patch("/:id/status", verifyAdminToken, updateOrderStatus); // Update order status (Admin only)

// Public/User routes
router.post('/', verifyUserToken, createAOrder); // create order
router.get("/email/:email", verifyUserToken, GetOrdersByEmail); // get orders by user email
router.put("/:id", verifyAdminToken, updateOrder); // update order (only pending orders, admin only: no storefront caller, and it accepts any field)
router.post("/:id/cancel", verifyUserToken, cancelOrder); // cancel order (only pending + COD)

module.exports = router;