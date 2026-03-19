// controllers/authController.js
const User   = require('../models/user');
const bcrypt = require('bcryptjs');
const jwt    = require('jsonwebtoken');


// ─── GET /sinup ───────────────────────────────────
const getSignup = (req, res) => {
    res.render('sinup', {
        error:     null,
        firstName: '',
        lastName:  '',
        email:     '',
        role:      ''
    });
};

// ─── POST /sinup ──────────────────────────────────
const postSignup = async (req, res) => {
    const { firstName, lastName, email, password, confirmPassword, role } = req.body;

    try {
        if (!firstName || !lastName || !email || !password || !role) {
            return res.render('sinup', {
                error: 'All fields are required!',
                firstName, lastName, email, role
            });
        }

        if (password !== confirmPassword) {
            return res.render('sinup', {
                error: 'Passwords do not match!',
                firstName, lastName, email, role
            });
        }

        if (password.length < 8) {
            return res.render('sinup', {
                error: 'Minimum 8 characters required!',
                firstName, lastName, email, role
            });
        }

        const existingUser = await User.findOne({ email });
        if (existingUser) {
            return res.render('sinup', {
                error: 'Email already exists!',
                firstName, lastName, email: '', role
            });
        }

        const hashedPassword = await bcrypt.hash(password, 10);

        const newUser = new User({
            firstName, lastName, email,
            password: hashedPassword, role
        });

        await newUser.save();
        res.redirect('/login?success=Account created! Please sign in.');

    } catch (err) {
        console.error(err);
        return res.render('sinup', {
            error: 'Something went wrong! Try again.',
            firstName, lastName, email, role
        });
    }
};

// ─── GET /login ───────────────────────────────────
const getLogin = (req, res) => {
    res.render('login', {
        error:   null,
        success: req.query.success || null,
        email:   ''
    });
};

// ─── POST /login ──────────────────────────────────
const postLogin = async (req, res) => {
    const { email, password } = req.body;

    try {
        if (!email || !password) {
            return res.render('login', {
                error: 'All fields are required!',
                success: null, email
            });
        }

        const user = await User.findOne({ email });
        if (!user) {
            return res.render('login', {
                error: 'Invalid email or password!',
                success: null, email
            });
        }

        const isMatch = await bcrypt.compare(password, user.password);
        if (!isMatch) {
            return res.render('login', {
                error: 'Invalid email or password!',
                success: null, email
            });
        }

        const token = jwt.sign(
            {
                id:        user._id,
                firstName: user.firstName,
                email:     user.email,
                role:      user.role
            },
            process.env.JWT_SECRET,
            { expiresIn: process.env.JWT_EXPIRE }
        );

        res.cookie('token', token, {
            httpOnly: true,
            maxAge:   7 * 24 * 60 * 60 * 1000
        });

        if (user.role === 'admin')   return res.redirect('/dashboard/admin');
        if (user.role === 'manager') return res.redirect('/dashboard/manager');
        return res.redirect('/dashboard/user');

    } catch (err) {
        console.error(err);
        return res.render('login', {
            error: 'Something went wrong!',
            success: null, email
        });
    }
};

// ─── GET /logout ──────────────────────────────────
const logout = (req, res) => {
    res.clearCookie('token');
    res.redirect('/login');
};

module.exports = { getSignup, postSignup, getLogin, postLogin, logout };