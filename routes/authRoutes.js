const express = require('express');
const router = express.Router();
const { noCache, alreadyLoggedIn } = require('../middlewares/auth');

const {
    getSignup,
    postSignup,
    getLogin,
    postLogin,
    logout,
} = require('../controllers/authController');

router.get('/', (req, res) => {
    res.redirect('/login');
});

router.get('/sinup',noCache, alreadyLoggedIn, getSignup);
router.post('/sinup', postSignup);

router.get('/login',noCache, alreadyLoggedIn, getLogin);
router.post('/login', postLogin);

router.get('/logout', logout);

module.exports = router;