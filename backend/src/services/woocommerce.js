const customers = [
  {
    id: 1,
    first_name: 'Amelia',
    last_name: 'Chen',
    email: 'amelia.chen@email.com',
    total_spent: '1247.50',
    orders_count: 3,
    date_created: '2024-08-12T14:22:00',
    billing: {
      first_name: 'Amelia',
      last_name: 'Chen',
      phone: '+1 555-0101',
      address_1: '742 Maple Drive',
      city: 'Portland',
      state: 'OR',
      postcode: '97201',
      country: 'US',
      email: 'amelia.chen@email.com',
    },
  },
  {
    id: 2,
    first_name: 'Marcus',
    last_name: 'Obi',
    email: 'marcus.obi@email.com',
    total_spent: '3892.00',
    orders_count: 3,
    date_created: '2024-06-03T09:15:00',
    billing: {
      first_name: 'Marcus',
      last_name: 'Obi',
      phone: '+44 20 7946 0958',
      address_1: '15 Kingsway',
      city: 'London',
      state: 'England',
      postcode: 'WC2B 6AN',
      country: 'GB',
      email: 'marcus.obi@email.com',
    },
  },
  {
    id: 3,
    first_name: 'Sofia',
    last_name: 'Ramirez',
    email: 'sofia.ramirez@email.com',
    total_spent: '562.30',
    orders_count: 3,
    date_created: '2025-01-19T11:40:00',
    billing: {
      first_name: 'Sofia',
      last_name: 'Ramirez',
      phone: '+34 912 345 678',
      address_1: 'Calle de Serrano 41',
      city: 'Madrid',
      state: 'Madrid',
      postcode: '28001',
      country: 'ES',
      email: 'sofia.ramirez@email.com',
    },
  },
  {
    id: 4,
    first_name: 'Liam',
    last_name: 'Foster',
    email: 'liam.foster@email.com',
    total_spent: '2105.75',
    orders_count: 3,
    date_created: '2024-11-28T16:05:00',
    billing: {
      first_name: 'Liam',
      last_name: 'Foster',
      phone: '+1 555-0198',
      address_1: '890 Oak Street',
      city: 'Austin',
      state: 'TX',
      postcode: '73301',
      country: 'US',
      email: 'liam.foster@email.com',
    },
  },
  {
    id: 5,
    first_name: 'Yuki',
    last_name: 'Tanaka',
    email: 'yuki.tanaka@email.com',
    total_spent: '4510.20',
    orders_count: 3,
    date_created: '2024-04-15T08:30:00',
    billing: {
      first_name: 'Yuki',
      last_name: 'Tanaka',
      phone: '+81 3-1234-5678',
      address_1: '2-3-1 Shibuya',
      city: 'Tokyo',
      state: 'Tokyo',
      postcode: '150-0002',
      country: 'JP',
      email: 'yuki.tanaka@email.com',
    },
  },
  {
    id: 6,
    first_name: 'Fatima',
    last_name: 'Al-Hassan',
    email: 'fatima.alhassan@email.com',
    total_spent: '189.99',
    orders_count: 3,
    date_created: '2025-03-02T13:18:00',
    billing: {
      first_name: 'Fatima',
      last_name: 'Al-Hassan',
      phone: '+971 4 123 4567',
      address_1: 'Marina Walk, Tower 3',
      city: 'Dubai',
      state: 'Dubai',
      postcode: '00000',
      country: 'AE',
      email: 'fatima.alhassan@email.com',
    },
  },
  {
    id: 7,
    first_name: 'Noah',
    last_name: 'Berg',
    email: 'noah.berg@email.com',
    total_spent: '876.40',
    orders_count: 3,
    date_created: '2025-02-14T10:50:00',
    billing: {
      first_name: 'Noah',
      last_name: 'Berg',
      phone: '+46 8 123 456',
      address_1: 'Drottninggatan 55',
      city: 'Stockholm',
      state: 'Stockholm',
      postcode: '111 21',
      country: 'SE',
      email: 'noah.berg@email.com',
    },
  },
  {
    id: 8,
    first_name: 'Priya',
    last_name: 'Sharma',
    email: 'priya.sharma@email.com',
    total_spent: '2634.10',
    orders_count: 3,
    date_created: '2024-09-07T17:45:00',
    billing: {
      first_name: 'Priya',
      last_name: 'Sharma',
      phone: '+91 22 6789 0123',
      address_1: 'Bandra West, Linking Road',
      city: 'Mumbai',
      state: 'Maharashtra',
      postcode: '400050',
      country: 'IN',
      email: 'priya.sharma@email.com',
    },
  },
];

const orders = [
  {
    id: 101,
    customer_id: 1,
    status: 'completed',
    total: '349.99',
    date_created: '2025-01-10T09:00:00',
    line_items: [{ name: 'Wireless Headphones', quantity: 1, total: '349.99' }],
  },
  {
    id: 102,
    customer_id: 1,
    status: 'completed',
    total: '597.51',
    date_created: '2025-02-22T14:30:00',
    line_items: [
      { name: 'Mechanical Keyboard', quantity: 1, total: '189.99' },
      { name: 'USB-C Hub', quantity: 2, total: '407.52' },
    ],
  },
  {
    id: 103,
    customer_id: 1,
    status: 'processing',
    total: '300.00',
    date_created: '2025-04-05T11:15:00',
    line_items: [
      { name: 'Monitor Stand', quantity: 1, total: '120.00' },
      { name: 'Desk Lamp', quantity: 2, total: '180.00' },
    ],
  },
  {
    id: 201,
    customer_id: 2,
    status: 'completed',
    total: '1299.00',
    date_created: '2024-07-18T10:00:00',
    line_items: [{ name: 'Laptop Pro 15"', quantity: 1, total: '1299.00' }],
  },
  {
    id: 202,
    customer_id: 2,
    status: 'completed',
    total: '899.00',
    date_created: '2024-11-02T16:45:00',
    line_items: [
      { name: 'Noise-Cancelling Earbuds', quantity: 2, total: '399.00' },
      { name: 'Laptop Sleeve', quantity: 1, total: '49.00' },
      { name: 'Webcam HD', quantity: 1, total: '451.00' },
    ],
  },
  {
    id: 203,
    customer_id: 2,
    status: 'completed',
    total: '1694.00',
    date_created: '2025-03-14T08:20:00',
    line_items: [{ name: '4K Monitor 27"', quantity: 1, total: '1694.00' }],
  },
  {
    id: 301,
    customer_id: 3,
    status: 'completed',
    total: '89.90',
    date_created: '2025-02-01T12:00:00',
    line_items: [
      { name: 'Phone Case', quantity: 1, total: '29.90' },
      { name: 'Screen Protector', quantity: 2, total: '60.00' },
    ],
  },
  {
    id: 302,
    customer_id: 3,
    status: 'completed',
    total: '222.40',
    date_created: '2025-03-10T09:30:00',
    line_items: [{ name: 'Bluetooth Speaker', quantity: 1, total: '222.40' }],
  },
  {
    id: 303,
    customer_id: 3,
    status: 'on-hold',
    total: '250.00',
    date_created: '2025-04-20T15:00:00',
    line_items: [{ name: 'Fitness Tracker', quantity: 1, total: '250.00' }],
  },
  {
    id: 401,
    customer_id: 4,
    status: 'completed',
    total: '749.99',
    date_created: '2024-12-05T11:00:00',
    line_items: [{ name: 'Tablet 10"', quantity: 1, total: '749.99' }],
  },
  {
    id: 402,
    customer_id: 4,
    status: 'completed',
    total: '555.76',
    date_created: '2025-01-28T14:10:00',
    line_items: [
      { name: 'Tablet Case', quantity: 1, total: '45.99' },
      { name: 'Stylus Pen', quantity: 2, total: '509.77' },
    ],
  },
  {
    id: 403,
    customer_id: 4,
    status: 'refunded',
    total: '800.00',
    date_created: '2025-03-08T10:45:00',
    line_items: [{ name: 'Smartwatch', quantity: 1, total: '800.00' }],
  },
  {
    id: 501,
    customer_id: 5,
    status: 'completed',
    total: '2100.00',
    date_created: '2024-05-20T09:00:00',
    line_items: [{ name: 'Camera Body', quantity: 1, total: '2100.00' }],
  },
  {
    id: 502,
    customer_id: 5,
    status: 'completed',
    total: '1210.20',
    date_created: '2024-09-15T13:30:00',
    line_items: [
      { name: 'Prime Lens 50mm', quantity: 1, total: '899.00' },
      { name: 'Camera Bag', quantity: 1, total: '311.20' },
    ],
  },
  {
    id: 503,
    customer_id: 5,
    status: 'completed',
    total: '1200.00',
    date_created: '2025-02-28T08:00:00',
    line_items: [
      { name: 'Tripod Pro', quantity: 1, total: '400.00' },
      { name: 'External Flash', quantity: 1, total: '800.00' },
    ],
  },
  {
    id: 601,
    customer_id: 6,
    status: 'completed',
    total: '79.99',
    date_created: '2025-03-15T10:00:00',
    line_items: [
      { name: 'Phone Charger', quantity: 1, total: '39.99' },
      { name: 'Cable Organizer', quantity: 1, total: '40.00' },
    ],
  },
  {
    id: 602,
    customer_id: 6,
    status: 'processing',
    total: '50.00',
    date_created: '2025-04-01T14:00:00',
    line_items: [{ name: 'USB Cable 3-Pack', quantity: 1, total: '50.00' }],
  },
  {
    id: 603,
    customer_id: 6,
    status: 'pending',
    total: '60.00',
    date_created: '2025-04-25T09:30:00',
    line_items: [{ name: 'Screen Cleaning Kit', quantity: 2, total: '60.00' }],
  },
  {
    id: 701,
    customer_id: 7,
    status: 'completed',
    total: '320.00',
    date_created: '2025-02-20T11:00:00',
    line_items: [{ name: 'Running Shoes', quantity: 1, total: '320.00' }],
  },
  {
    id: 702,
    customer_id: 7,
    status: 'completed',
    total: '256.40',
    date_created: '2025-03-30T15:30:00',
    line_items: [{ name: 'Sport Watch', quantity: 1, total: '256.40' }],
  },
  {
    id: 703,
    customer_id: 7,
    status: 'completed',
    total: '300.00',
    date_created: '2025-04-18T10:00:00',
    line_items: [
      { name: 'Gym Bag', quantity: 1, total: '100.00' },
      { name: 'Water Bottle', quantity: 2, total: '200.00' },
    ],
  },
  {
    id: 801,
    customer_id: 8,
    status: 'completed',
    total: '999.00',
    date_created: '2024-10-10T08:00:00',
    line_items: [{ name: 'Drone Mini', quantity: 1, total: '999.00' }],
  },
  {
    id: 802,
    customer_id: 8,
    status: 'completed',
    total: '835.10',
    date_created: '2025-01-05T12:00:00',
    line_items: [
      { name: 'Extra Battery Pack', quantity: 2, total: '300.00' },
      { name: 'Propeller Guards', quantity: 1, total: '35.10' },
      { name: 'Carrying Case', quantity: 1, total: '500.00' },
    ],
  },
  {
    id: 803,
    customer_id: 8,
    status: 'processing',
    total: '800.00',
    date_created: '2025-04-12T09:00:00',
    line_items: [
      { name: 'ND Filter Set', quantity: 1, total: '200.00' },
      { name: 'Memory Card 256GB', quantity: 2, total: '600.00' },
    ],
  },
];

/**
 * Get all customers, optionally filtered by search term.
 *
 * @param {{ search?: string }} [params]
 * @returns {Promise<Array>}
 */
async function getCustomers({ search } = {}) {
  await new Promise((r) => setTimeout(r, 50));

  let results = customers;

  if (search) {
    const q = search.toLowerCase();
    results = results.filter(
      (c) =>
        c.first_name.toLowerCase().includes(q) ||
        c.last_name.toLowerCase().includes(q) ||
        c.email.toLowerCase().includes(q)
    );
  }

  return results;
}

/**
 * Get a single customer by ID.
 * Mirrors GET request for customer
 * Added order count and total spent for better UI/UX
 * @param {number} id
 * @returns {Promise<object|undefined>}
 */
async function getCustomerById(id) {
  await new Promise((r) => setTimeout(r, 50));
  return customers.find((c) => c.id === id);
}

/**
 * Get all orders for a given customer.
 * Mirrors: GET for individual customer
 *
 * @param {number} customerId
 * @returns {Promise<Array>}
 */
async function getOrdersByCustomer(customerId) {
  await new Promise((r) => setTimeout(r, 50));
  return orders.filter((o) => o.customer_id === customerId);
}

module.exports = {
  getCustomers,
  getCustomerById,
  getOrdersByCustomer,
};
