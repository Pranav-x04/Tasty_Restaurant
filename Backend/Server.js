const express = require('express');
require('dotenv').config();
const cors = require('cors');
const app = express();
const session = require('express-session');
const db = require('./config/config');
const reservationRoutes = require('./Routes/appRoutes');


db.raw('SELECT 1')
  .then(() => console.log('✅ Database connected successfully!'))
  .catch((err) => console.error('❌ Database connection failed:', err.message));


// middleware
app.use(cors({
  origin: 'http://localhost:4200',
  credentials: true
}));

app.use(express.json());


app.use(session({
  secret: process.env.SESSION_SECRET, 
  resave: false,
  saveUninitialized: true,
}));

//connect routes
app.use('/', reservationRoutes);

//For undefined routes
app.use((req, res) => {
  res.status(404).send('Route not found');
});

// start server
app.listen(3001, () => {
  console.log(`🚀 Server running at http://localhost:3001`);
});