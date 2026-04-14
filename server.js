require('dotenv').config();
const express = require('express');
const cors = require('cors');

const app = express();
const studentRoutes = require('./routes/studentRoutes');

app.use(cors());
app.use(express.json());

app.use('/api', studentRoutes);

app.get('/', (req, res) => {
  res.send('API is running');
});

const PORT = process.env.PORT || 3000;

app.listen(PORT, () => {
  console.log(`Server is running on port ${PORT}`);
});