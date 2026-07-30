const express = require('express');
const router = express.Router();
const authController = require('../controllers/authController');
const authMiddleware = require('../middleware/authMiddleware');

// Əgər authController-də adı loginUser-dirsə authController.loginUser, login-dirsə authController.login
router.post('/register', authController.register || authController.registerUser);
router.post('/login', authController.login || authController.loginUser);

router.get('/me', authMiddleware, (req, res) => {
    res.json({
        message: "Sən uğurla avtorizasiyadan keçdin!",
        user: req.user
    });
});

module.exports = router;