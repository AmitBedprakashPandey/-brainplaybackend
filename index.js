import dotenv from "dotenv";
import express from "express";
import cors from "cors";
import bodyParser from "body-parser";
import mongoose from "mongoose";
dotenv.config();
const app = express();
// Enable CORS for all origins (you might want to restrict this in production)
// app.use(cors({
//   origin: ["https://brian-play-admin.vercel.app","https://www.interschoolosf.in","https://interschoolosf.in"], 
//   methods: ["GET", "POST", "PUT", "DELETE"],
// }));


app.use(cors())
app.use(bodyParser.json({ limit: "500mb" }));
app.use(express.urlencoded({ limit: "500mb", extended: true }));


import participantRoutes from "./routes/participantRoutes.js";
import mailRoutes from "./routes/mailRoutes.js";
import examRoutes from "./routes/examRoutes.js";
import eventRoutes from "./routes/EventsRoutes.js";
import schoolRoutes from "./routes/schoolRoutes.js";
import paymentRoutes from "./routes/paymentRoutes.js";
import postRoutes from "./routes/postRoutes.js";
import otpRoutes from "./routes/OtpRoutes.js";
import AuthRoutes from "./routes/AuthRouter.js";
import EnquiryRoutes from "./routes/EnquiryRoutes.js";
import PhonePeRouter from "./routes/PhonePeRouter.js";
import MegaRoutes from "./routes/MegaRoutes.js";
import OrderRoutes from "./routes/orderRoutes.js";



app.use("/api/auth", AuthRoutes);
app.use('/api/students', participantRoutes);
app.use('/api/exams', examRoutes);
app.use('/api/events', eventRoutes);
app.use('/api/schools', schoolRoutes);
app.use('/api/payments', paymentRoutes);
app.use('/api/news', postRoutes);
app.use('/api/otp', otpRoutes);
app.use('/api/enquiry', EnquiryRoutes);
app.use('/api/order',OrderRoutes)
app.use('/api/mail', mailRoutes);
app.use('/api/phonepe',PhonePeRouter)
app.use('/api/mega', MegaRoutes);

const PORT = process.env.PORT;


mongoose.connect(process.env.MONGO_URI)
.then(() => console.log('✅ MongoDB connected'))
.catch(err => console.error('❌ MongoDB connection error:', err));


app.listen(PORT, async () => {
    console.log(`🚀 Server running on port ${PORT}`)
    
    //   const url = await ngrok.connect(PORT);
    //   console.log(`🌍 Public URL: ${url}`);
    
    
});
