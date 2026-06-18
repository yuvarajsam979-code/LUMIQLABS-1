const mongoose = require('mongoose');

async function connectMongo() {
  const uri = process.env.MONGODB_URI;
  if (!uri) {
    throw new Error(
      'MONGODB_URI is required. Create a backend/.env file based on backend/.env.example.'
    );
  }

  mongoose.set('strictQuery', true);
  await mongoose.connect(uri);
}


module.exports = { connectMongo };

