const wooCommerce = require('../src/services/woocommerce');

describe('WooCommerce mock', () => {
  test('getCustomers returns an array', async () => {
    const customers = await wooCommerce.getCustomers();
    expect(Array.isArray(customers)).toBe(true);
    expect(customers.length).toBeGreaterThan(0);
  });

  test('getCustomerById returns a customer', async () => {
    const customer = await wooCommerce.getCustomerById(1);
    expect(customer.id).toBe(1);
    expect(customer.email).toBeDefined();
  });

  test('getOrdersByCustomer returns orders', async () => {
    const orders = await wooCommerce.getOrdersByCustomer(1);
    expect(Array.isArray(orders)).toBe(true);
    expect(orders.length).toBeGreaterThan(0);
  });
});
