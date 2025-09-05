const express = require('express');
const mongoose = require('mongoose');
const cors = require('cors');
require('dotenv').config();

const app = express();
const port = process.env.PORT || 5000;

// Middleware
app.use(cors());
app.use(express.json());

// Database Connection
mongoose.connect(process.env.MONGO_URI, {
  useNewUrlParser: true,
  useUnifiedTopology: true
})
.then(() => console.log('MongoDB connection established'))
.catch(err => console.error('MongoDB connection error:', err));

// Routes
app.get('/health', (req, res) => {
  res.status(200).send('OK');
});

const profilesRouter = require('./routes/profile');
app.use('/api/profiles', profilesRouter);

app.listen(port, () => {
  console.log(`Server is running on port: ${port}`);
});