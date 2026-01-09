const express = require('express');
const mongoose = require('mongoose');
const cors = require('cors');
require('dotenv').config();

const app = express();

// Middleware
app.use(cors());
app.use(express.json());
app.use(express.static('.')); // Serve static files

// Routes
app.use('/api/patients', require('./routes/patients'));
app.use('/api/lab-requests', require('./routes/labRequests'));
app.use('/api/prescriptions', require('./routes/prescriptions'));
app.use('/api/visit-notes', require('./routes/visitNotes'));
app.use('/api/inventory', require('./routes/inventory'));
app.use('/api/users', require('./routes/users'));

// MongoDB Connection
const MONGODB_URI = process.env.MONGODB_URI || 'mongodb://localhost:27017/kumi-clinic';

if (!process.env.MONGODB_URI) {
  console.warn('⚠️  WARNING: MONGODB_URI not set in .env file');
  console.warn('   Using default local MongoDB connection');
  console.warn('   For MongoDB Atlas, create .env file with your connection string');
  console.warn('   See MONGODB_ATLAS_SETUP.md for instructions\n');
}

mongoose.connect(MONGODB_URI, {
  useNewUrlParser: true,
  useUnifiedTopology: true,
})
.then(() => {
  console.log('✅ MongoDB Connected Successfully');
  if (MONGODB_URI.includes('mongodb+srv://')) {
    console.log('   Using MongoDB Atlas (Cloud)');
  } else {
    console.log('   Using Local MongoDB');
  }
})
.catch(err => {
  console.error('❌ MongoDB Connection Error:', err.message);
  console.error('\n💡 Troubleshooting:');
  console.error('   1. Check your .env file has MONGODB_URI set');
  console.error('   2. Verify MongoDB Atlas cluster is running');
  console.error('   3. Check network access settings in Atlas');
  console.error('   4. Ensure username/password are correct');
  console.error('   5. See MONGODB_ATLAS_SETUP.md for help\n');
  process.exit(1);
});

const PORT = process.env.PORT || 3000;
app.listen(PORT, () => {
  console.log(`Server running on port ${PORT}`);
});

