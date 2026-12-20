import { Router } from "express";
import authController from "./auth.controller.js";
import validationMiddleware from "../../middleware/validation.middleware.js";
import {
    registerDto,
    loginDto,
    verifyAccountDto,
    resendOtpDto,
} from "./auth.dto.js";
import { authLimiter } from "../../middleware/rateLimiter.middleware.js";

const authRouter = Router();

authRouter.post(
    "/",
    authLimiter,
    validationMiddleware(registerDto),
    authController.register,
);
authRouter.post(
    "/verify-account",
    authLimiter,
    validationMiddleware(verifyAccountDto),
    authController.verifyAccount,
);
authRouter.post(
    "/resend-otp",
    authLimiter,
    validationMiddleware(resendOtpDto),
    authController.resendOtp,
);
authRouter.post(
    "/login",
    authLimiter,
    validationMiddleware(loginDto),
    authController.login,
);

export default authRouter;
