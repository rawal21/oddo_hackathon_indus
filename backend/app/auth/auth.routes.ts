import { Router } from "express";
import * as authController from "./auth.controller";
import * as authValidation from "./auth.validation";
import { authLimiter } from "../common/middleware/rate-limiter.middleware";
import { catchError } from "../common/middleware/catch-error.middleware";

const router = Router();

// Zod validation middleware wrapper
const validate = authValidation.validate;

router.post(
  "/register", 
  validate(authValidation.signupSchema), 
  authController.register
);

router.post(
  "/login", 
  authLimiter, 
  validate(authValidation.loginSchema), 
  authController.login
);

router.post(
  "/forgot-password", 
  authLimiter, 
  validate(authValidation.forgotPasswordSchema), 
  authController.forgotPassword
);

router.post(
  "/verify-otp", 
  authLimiter, 
  validate(authValidation.verifyOtpSchema), 
  authController.verifyOtp
);

router.post(
  "/reset-password", 
  authLimiter, 
  validate(authValidation.resetPasswordSchema), 
  authController.resetPassword
);

router.post("/refresh", authController.refreshToken);
router.post("/refresh-token", authController.refreshToken);
router.post("/logout", authController.logout);

export default router;