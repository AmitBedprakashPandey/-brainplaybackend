require("dotenv").config();
const express = require('express');
const cors = require('cors');
const mongoose = require('mongoose');
const participantRoutes = require('./routes/participantRoutes');
const mailRoutes = require('./routes/mailRoutes');
const examRoutes = require('./routes/examRoutes');
const eventRoutes = require('./routes/EventsRoutes');
const schoolRoutes = require('./routes/schoolRoutes');
const paymentRoutes = require('./routes/paymentRoutes');
const postRoutes = require('./routes/postRoutes');
const otpRoutes = require('./routes/OtpRoutes');
const AuthRoutes = require('./routes/AuthRouter');
const EnquiryRoutes = require('./routes/EnquiryRoutes');

const app = express();

// Enable CORS for all origins (you might want to restrict this in production)
app.use(cors());

app.use(express.json({ limit: '5mb' })); // Allow large Base64 uploads
app.use("/api/auth", AuthRoutes);
app.use('/api/students', participantRoutes);
app.use('/api/exams', examRoutes);
app.use('/api/events', eventRoutes);
app.use('/api/schools', schoolRoutes);
app.use('/api/payments', paymentRoutes);
app.use('/api/news', postRoutes);
app.use('/api/otp', otpRoutes);
app.use('/api/enquiry', EnquiryRoutes);

app.use('/api/mail', mailRoutes);

mongoose.connect(process.env.MONGO_URI)
.then(() => console.log('✅ MongoDB connected'))
.catch(err => console.error('❌ MongoDB connection error:', err));

const PORT = process.env.PORT;
app.listen(PORT, () => console.log(`🚀 Server running on port ${PORT}`));
