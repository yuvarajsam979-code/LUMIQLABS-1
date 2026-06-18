const express = require('express');
const cors = require('cors');
const helmet = require('helmet');
const morgan = require('morgan');
require('express-async-errors');

const { notFoundHandler, errorHandler } = require('./middleware/error');
const authRoutes = require('./routes/auth.routes');
const productsRoutes = require('./routes/products.routes');
const inventoryRoutes = require('./routes/inventory.routes');
const customersRoutes = require('./routes/customers.routes');
const suppliersRoutes = require('./routes/suppliers.routes');
const ordersRoutes = require('./routes/orders.routes');
const chitsRoutes = require('./routes/chits.routes');
const reportsRoutes = require('./routes/reports.routes');

function createApp() {
  const app = express();


  app.use(helmet());
  app.use(cors());
  app.use(morgan('dev'));

  app.use(express.json({ limit: '1mb' }));

  app.get('/health', (req, res) => {
    res.json({ ok: true });
  });

  app.use('/api/auth', authRoutes);

  app.use('/api/products', productsRoutes);
  app.use('/api/inventory', inventoryRoutes);
  app.use('/api/customers', customersRoutes);
  app.use('/api/suppliers', suppliersRoutes);
  app.use('/api/orders', ordersRoutes);
  app.use('/api/chits', chitsRoutes);
  app.use('/api/reports', reportsRoutes);

  app.use(notFoundHandler);
  app.use(errorHandler);


  return app;
}

module.exports = { createApp };

