import userRepo from "../user/user.repository.js";
import authRepo from "./auth.repository.js";
import {
    comparePassword,
    hashPassword,
} from "../../common/utils/password/hashPassword.js";
import { generateOTP } from "../../common/utils/generateOTP.js";
import { AppError } from "../../common/utils/error/error.js";
import generateToken from "../../common/utils/token/generateToken.js";
import { sendMail } from "../../common/utils/nodemailer/nodemailer.js";

async function register(userData) {
    const user = await userRepo.findUserByEmail(userData.email);
    if (user) throw new AppError("User already exists", 409);

    userData.password = await hashPassword(userData.password);

    const createdUser = await userRepo.createUser(userData);

    const otp = generateOTP();
    await authRepo.createOTP(
        createdUser._id,
        otp,
        new Date(Date.now() + 10 * 60 * 1000),
    );

    await sendMail(
        createdUser.email,
        "Verify your email",
        `<h1>Your OTP is ${otp}</h1>`,
    );
}

async function verifyAccount(email, otp) {
    const user = await userRepo.findUserByEmail(email);
    if (!user) throw new AppError("User not found", 400);

    const isCodeValid = await authRepo.findOTPByUserId(user._id);
    if (!isCodeValid) {
        throw new AppError("OTP not found", 400);
    }
    if (isCodeValid.otp !== otp)
        throw new AppError("Invalid OTP or Expired", 400);

    await userRepo.updateUser(user._id, { isVerified: true });
    await authRepo.deleteOTP(user._id);
}

async function resendOtp(email) {
    const user = await userRepo.findUserByEmail(email);
    if (!user) throw new AppError("User not found", 400);

    await authRepo.deleteAllOTP(user._id);

    const otp = generateOTP();
    await authRepo.createOTP(
        user._id,
        otp,
        new Date(Date.now() + 10 * 60 * 1000),
    );

    await sendMail(
        user.email,
        "Verify your email",
        `<h1>Your OTP is ${otp}</h1>`,
    );
}

async function login(email, password) {
    const user = await userRepo.findUserByEmail(email);
    if (!user) throw new AppError("Invalid password or email", 401);

    if (!user.isVerified) throw new AppError("Please verify your account", 403);

    if (!(await comparePassword(password, user.password)))
        throw new AppError("Invalid password or email", 401);

    const payload = {
        sub: user._id,
        userName: user.userName,
        email: user.email,
    };
    const token = generateToken(payload);

    return token;
}

export default { register, verifyAccount, resendOtp, login };
