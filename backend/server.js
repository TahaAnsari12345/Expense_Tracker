
const express = require('express');
const cors = require('cors');  
require('dotenv').config();

const expenseRoutes = require('./routes/expenseRoutes');
const authRoutes = require('./routes/authRoutes');

const app = express();
const PORT = process.env.PORT || 5000;

app.use(cors());
app.use(express.json());

app.get('/', (req, res) => res.send('Expense Tracker API is running.'));
app.use('/auth', authRoutes);
app.use('/expenses', expenseRoutes);

const server = app.listen(PORT, () => {
  console.log(`Server running on http://localhost:${PORT}`);
});

server.on('error', (error) => {
  if (error.code === 'EADDRINUSE') {
    console.error(`Port ${PORT} is already in use. Stop the other server or change PORT in .env.`);
  } else {
    console.error('Unable to start server:', error.message);
  }
  process.exit(1);
});
