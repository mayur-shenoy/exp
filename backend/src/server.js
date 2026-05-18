require('dotenv').config();

const cors = require('cors');
const express = require('express');
const mongoose = require('mongoose');
const morgan = require('morgan');
const ideaRoutes = require('./routes/ideas');

const app = express();
const port = process.env.PORT || 5000;
const mongoUri = process.env.MONGODB_URI || 'mongodb://127.0.0.1:27017/idea-harbor';
const clientOrigin = process.env.CLIENT_ORIGIN || 'http://localhost:5173';

app.use(cors({ origin: clientOrigin }));
app.use(express.json());
app.use(morgan('dev'));

app.get('/api/health', (req, res) => {
  res.json({
    status: 'ok',
    database: mongoose.connection.readyState === 1 ? 'connected' : 'connecting',
  });
});

app.use('/api/ideas', ideaRoutes);

app.use((req, res) => {
  res.status(404).json({ message: 'Route not found' });
});

app.use((error, req, res, next) => {
  const status = error.name === 'ValidationError' ? 400 : 500;
  const message = status === 400 ? error.message : 'Something went wrong';

  res.status(status).json({ message });
});

function connectDatabase() {
  mongoose
    .connect(mongoUri)
    .then(() => {
      console.log('MongoDB connected');
    })
    .catch((error) => {
      console.warn(`MongoDB unavailable: ${error.message}`);
      console.warn('The API is running, but saved ideas need MongoDB to persist.');
    });
}

app.listen(port, () => {
  console.log(`Idea Harbor API running on http://localhost:${port}`);
  connectDatabase();
});
