// for errors and dotenv
require('dotenv').config();
require('express-async-errors');
const path = require('path');

// connect db
const connectDB = require('./db/connect');

// express
const express = require('express');
const app = express();

// For security, debugging, and enable specific cross-origin-resource sharing(cors) to set for users.
const cors = require('cors');
const morgan = require('morgan');
const helmet = require('helmet');

// Import routes
const productRoutes = require('./routes/productRoutes');
const messageRoutes = require('./routes/messageRoutes');
const ratingRoutes = require('./routes/ratingRoutes');
const cartRoutes = require('./routes/cartRoutes');
const orderRoutes = require('./routes/orderRoutes');
const userRoutes = require('./routes/userRoutes');

// middleware
app.use('/uploads', express.static(path.join(__dirname, 'uploads')));
app.use(express.json());
app.use(express.urlencoded({ extended: true }));
app.use(cors());
app.use(helmet());
app.use(morgan('dev'));

// routes
app.use('/api/products', productRoutes);
app.use('/api/ratings', ratingRoutes);
app.use('/api/messages', messageRoutes);
app.use('/api/cart', cartRoutes);
app.use('/api/orders', orderRoutes);
app.use('/api/users', userRoutes);


// Connect to DB and listen to incoming request at port 5000
const port = process.env.PORT || 3000;
const start = async () => {
  try {
    await connectDB(process.env.MONGO_URI);
    app.listen(port, () => console.log(`Server is listening at port ${port}`));
  } catch (error) {
    console.log(error);
  }
};

start();