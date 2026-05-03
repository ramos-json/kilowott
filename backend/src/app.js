const path = require('path');
require('dotenv').config({ path: path.join(__dirname, '..', '.env') });

const express = require('express');
const cors = require('cors');

const customerRoutes = require('./routes/customers');
const crmRoutes = require('./routes/crm');
const dashboardRoutes = require('./routes/dashboard');

const app = express();
const PORT = process.env.PORT || 4000;

app.use(cors());
app.use(express.json());

app.use('/api', dashboardRoutes);
app.use('/api', customerRoutes);
app.use('/api', crmRoutes);

app.use((err, req, res, _next) => {
  console.error(err.stack);
  res.status(500).json({ error: 'Internal server error' });
});

if (require.main === module) {
  app.listen(PORT, () => {
    console.log(`CRM backend listening on http://localhost:${PORT}`);
  });
}

module.exports = app;
