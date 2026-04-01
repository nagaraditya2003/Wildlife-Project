const express = require('express');
const cors = require('cors');
const dotenv = require('dotenv');
const connectDB = require('./config/db');

dotenv.config();
connectDB();

const app = express();

app.use(cors({ origin: 'http://localhost:5173' }));
app.use(express.json({ limit: '20mb' }));
app.use(express.urlencoded({ limit: '20mb', extended: true }));

// Routes
app.use('/api/identify', require('./routes/identify'));
app.use('/api/detections', require('./routes/detections'));
app.use('/api/species',    require('./routes/species'));
app.use('/api/activist',   require('./routes/activist'));

app.get('/', (req, res) => res.send('Wildlife API running'));

const PORT = process.env.PORT || 5000;
app.listen(PORT, () => console.log(`Server running on http://localhost:${PORT}`));