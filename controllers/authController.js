const User = require('../models/User');
const bcrypt = require('bcrypt');

// Show Register
exports.getRegister = (req, res) => {
    res.render('register');
};

// Register User
exports.postRegister = async (req, res) => {
    const { name, email, password } = req.body;

    const existingUser = await User.findOne({ email });
    if (existingUser) {
        return res.send("Email already exists");
    }

    const hashedPassword = await bcrypt.hash(password, 10);

    await User.create({
        name,
        email,
        password: hashedPassword
    });

    res.redirect('/login');
};

// Show Login
exports.getLogin = (req, res) => {
    res.render('login');
};

// Login
exports.postLogin = async (req, res) => {
    const { email, password } = req.body;

    const user = await User.findOne({ email });
    if (!user) {
        return res.send("User not found");
    }

    const isMatch = await bcrypt.compare(password, user.password);
    if (!isMatch) {
        return res.send("Incorrect password");
    }

    req.session.user = user;

    res.redirect('/dashboard');
};

// Dashboard
exports.getDashboard = (req, res) => {
    res.render('dashboard');
};

// Logout
exports.logout = (req, res) => {
    req.session.destroy();
    res.redirect('/login');
};