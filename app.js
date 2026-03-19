const express         = require('express');
const path            = require('path');
const mongoose        = require('mongoose');
const cookieParser    = require('cookie-parser');
const authRoutes      = require('./routes/authRoutes');
const dashboardRoutes = require('./routes/dashboardRoutes');
require('dotenv').config();
 
const app  = express();
const Port = process.env.PORT || 4001;
 
// ─── VIEW ENGINE ──────────────────────────────────
app.set('view engine', 'ejs');
app.set('views', path.join(__dirname, 'views'));
 
// ─── MIDDLEWARE ───────────────────────────────────
app.use(express.urlencoded({ extended: true }));
app.use(express.json());
app.use(cookieParser());
 
// ─── DATABASE ─────────────────────────────────────
const connectDB = async () => {
    try {
        await mongoose.connect('mongodb://127.0.0.1:27017/RBACapp');
        console.log('✅ MongoDB Connected!');
    } catch (err) {
        console.log('❌ MongoDB Error:', err.message);
    }
};
connectDB();
 
// ─── ROUTES ───────────────────────────────────────
app.use('/', authRoutes);
app.use('/dashboard', dashboardRoutes);
 
// ─── START SERVER ─────────────────────────────────
app.listen(Port, () => {
    console.log(`🚀 Server running at http://localhost:${Port}`);
});