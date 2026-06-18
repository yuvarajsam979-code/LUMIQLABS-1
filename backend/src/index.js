require('dotenv').config();

const { connectMongo } = require('./lib/mongo');
const { createApp } = require('./app');

async function start() {
  await connectMongo();
  const app = createApp();

  const port = process.env.PORT || 4000;
  app.listen(port, () => {
    // eslint-disable-next-line no-console
    console.log(`API listening on http://localhost:${port}`);
  });
}

start().catch((err) => {
  // eslint-disable-next-line no-console
  console.error('Failed to start server', err);
  process.exit(1);
});

