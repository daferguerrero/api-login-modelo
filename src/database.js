const mongoose = require('mongoose');

const MONGODB_URI = process.env.MONGODB_URI || 'mongodb://localhost:27017/login';

// mongoose.connect('mongodb://localhost:27017/login')
mongoose.connect(MONGODB_URI)
  .then(() => console.log('MongoDB conectado correctamente'))
  .catch((error) => {
      console.error('Error conectando a MongoDB:', error);
    });