import express from 'express';

import { SignUp, Login, Logout, verifyEmail,refreshAccessToken, forgetPassword, resetPassword } from '../controllers/auth.Controllers.js';

const router = express.Router();

router.post("/signup", SignUp);
router.post("/login", Login);
router.post("/logout", Logout);
router.post("/verify-email", verifyEmail);
router.post("/refresh", refreshAccessToken);
router.post("/forget-password", forgetPassword);
router.post("/reset-password", resetPassword);

export default router;