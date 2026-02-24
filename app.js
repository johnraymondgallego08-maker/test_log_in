require('dotenv').config();
const express = require('express');
const mongoose = require('mongoose');
const session = require('express-session');
const expressLayouts = require('express-ejs-layouts');

const app = express();

// ==============================
// CONNECT TO jdb DATABASE
// ==============================
mongoose.connect(process.env.MONGO_URI, {
    dbName: "jdb"
})
.then(() => console.log('✅ Connected to jdb database'))
.catch(err => console.log('❌ Database Error:', err));

// ==============================
// MIDDLEWARE
// ==============================
app.use(express.urlencoded({ extended: true }));
app.use(express.static('public'));

// ==============================
// VIEW ENGINE + LAYOUT
// ==============================
app.set('view engine', 'ejs');
app.use(expressLayouts);
app.set('layout', 'layouts/main');

// ==============================
// SESSION (Simple + Stable)
// ==============================
app.use(session({
    secret: 'supersecretkey',
    resave: false,
    saveUninitialized: false
}));

// Make user available in all views
app.use((req, res, next) => {
    res.locals.user = req.session.user || null;
    next();
});

// ==============================
// ROUTES
// ==============================
app.use('/', require('./routes/authRoutes'));

// ==============================
// START SERVER
// ==============================
app.listen(3000, () => {
    console.log('🚀 Server running at http://localhost:3000');
});