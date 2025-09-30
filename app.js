const express = require('express');
const mongoose = require('mongoose');
const User = require('./models/usermodel');

const app = express();

// Middleware for parsing JSON
app.use(express.json());

// Connect to MongoDB Atlas
// Start-up sequence: connect to MongoDB, then run DB ops, then start server
async function start() {
  const uri = process.env.MONGO_URI || "mongodb+srv://Health_Monitor:JIzEcW7FXx7jNk83@cluster0.ouwwape.mongodb.net/cluster0?retryWrites=true&w=majority&appName=Cluster0";
  try {
    await mongoose.connect(uri, { serverSelectionTimeoutMS: 10000 });
    console.log('✅ MongoDB connected');

    try {
      const test = new User({ name: 'Mohammad', email: 'killedkeeda@gmail.com' });
      await test.save();
      console.log('✅ Test document inserted into MongoDB');
    } catch (err) {
      console.warn('❌ Insert failed (continuing):', err && err.message ? err.message : err);
    }

    // Start Express server only after DB is reachable
    const PORT = process.env.PORT || 3000;
    app.listen(PORT, () => {
      console.log(`🚀 Server running on port ${PORT}`);
    });
  } catch (err) {
    console.error('❌ Failed to connect to MongoDB or start app:', err && err.message ? err.message : err);
    // Exit so process managers (nodemon) know it failed; they can restart after fixes
    process.exit(1);
  }
}

start();
