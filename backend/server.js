
require('dotenv').config();

const express = require('express');
const cors = require('cors');
const morgan = require('morgan');

const app = express();

app.use(cors());
app.use(express.json());
app.use(morgan('dev'));

const PORT = 5001;

// Register existing routes here.
app.use('/api/games', require('./routes/gameRoutes'));
app.use('/api/twitch', require('./routes/twitchRoutes'));
app.use('/api/news', require('./routes/newsRoutes'));

app.get('/', (req, res) => {
  res.json({ message: 'NexPlay API is running!' });
});

app.listen(PORT, () => {
  console.log(`NexPlay backend running on port ${PORT}`);
});
