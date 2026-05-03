const express = require('express');
const wooCommerce = require('../services/woocommerce');
const router = express.Router();

// search on every keystroke
router.get('/customers', async (req, res, next) => {
  try {
    const customers = await wooCommerce.getCustomers({ search: req.query.search });
    res.json(customers);
  } catch (err) {
    next(err);
  }
});

// GET individual customer
router.get('/customers/:id', async (req, res, next) => {
  try {
    const customer = await wooCommerce.getCustomerById(Number(req.params.id));
    if (!customer) return res.status(404).json({ error: 'Customer not found' });
    res.json(customer);
  } catch (err) {
    next(err);
  }
});

// GET individual cutomer orders
router.get('/customers/:id/orders', async (req, res, next) => {
  try {
    const orders = await wooCommerce.getOrdersByCustomer(Number(req.params.id));
    res.json(orders);
  } catch (err) {
    next(err);
  }
});

module.exports = router;
