const express = require('express');
const router = express.Router();
const authController = require('../controllers/authController');
const { registerValidator, loginValidator } = require('../validators/authValidator');
const { authenticateToken } = require('../middleware/auth');

router.post(
  '/register',
  registerValidator,
  authController.handleValidationErrors,
  authController.register
);

router.post(
  '/login',
  loginValidator,
  authController.handleValidationErrors,
  authController.login
);

router.get(
  '/me',
  authenticateToken,
  authController.getMe
);

module.exports = router;