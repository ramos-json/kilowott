const express = require('express');
const wooCommerce = require('../services/woocommerce');
const db = require('../db/database');
const router = express.Router();

router.get('/dashboard', async (req, res, next) => {
  try {
    const customers = await wooCommerce.getCustomers();
    const totalCustomers = customers.length;
    const totalRevenue = customers.reduce((sum, c) => sum + parseFloat(c.total_spent), 0);
    //avg order = total revenue / total no of orders
    const avgOrderValue = totalRevenue / customers.reduce((sum, c) => sum + c.orders_count, 0);

    const orders = await wooCommerce.getOrdersByCustomer(1);
    const allOrders = [];
    for (const c of customers) {
      const cOrders = await wooCommerce.getOrdersByCustomer(c.id);
      allOrders.push(...cOrders);
    }

    const statusCounts = {};
    for (const o of allOrders) {
      statusCounts[o.status] = (statusCounts[o.status] || 0) + 1;
    }

    const sorted = [...customers].sort((a, b) => parseFloat(b.total_spent) - parseFloat(a.total_spent));
    const topCustomers = sorted.slice(0, 5).map((c) => ({
      name: `${c.first_name} ${c.last_name}`,
      total_spent: parseFloat(c.total_spent),
      orders_count: c.orders_count,
    }));

    const totalNotes = db.prepare('SELECT COUNT(*) as count FROM notes').get();
    const totalTags = db.prepare('SELECT COUNT(*) as count FROM tags').get();

    res.json({
      totalCustomers,
      totalRevenue,
      avgOrderValue,
      totalOrders: allOrders.length,
      statusCounts,
      topCustomers,
      crmActivity: {
        totalNotes: totalNotes.count,
        totalTags: totalTags.count,
      },
    });
  } catch (err) {
    next(err);
  }
});

module.exports = router;
