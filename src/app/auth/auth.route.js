import { Router } from "express";
import authController from "./auth.controller.js";
import validationMiddleware from "../../middleware/validation.middleware.js";
import {
    registerDto,
    loginDto,
    verifyAccountDto,
    resendOtpDto,
} from "./auth.dto.js";

const authRouter = Router();

authRouter.post(
    "/",
    validationMiddleware(registerDto),
    authController.register,
);
authRouter.post(
    "/verify-account",
    validationMiddleware(verifyAccountDto),
    authController.verifyAccount,
);
authRouter.post(
    "/resend-otp",
    validationMiddleware(resendOtpDto),
    authController.resendOtp,
);
authRouter.post("/login", validationMiddleware(loginDto), authController.login);

export default authRouter;
