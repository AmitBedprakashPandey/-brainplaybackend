require("dotenv").config();
const express = require('express');
const mongoose = require('mongoose');
const participantRoutes = require('./routes/participantRoutes');
const mailRoutes = require('./routes/mailRoutes');

const app = express();

app.use(express.json({ limit: '5mb' })); // Allow large Base64 uploads

app.use('/api/participants', participantRoutes);
app.use('/api/mail', mailRoutes);

mongoose.connect('mongodb://localhost:27017/eventdb')
.then(() => console.log('✅ MongoDB connected'))
.catch(err => console.error('❌ MongoDB connection error:', err));

const PORT = process.env.PORT || 5000;
app.listen(PORT, () => console.log(`🚀 Server running on port ${PORT}`));
