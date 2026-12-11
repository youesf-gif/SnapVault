import authService from "./auth.service.js";

async function register(req, res, next) {
    try {
        await authService.register(req.body);
        res.status(201).json({ message: "Account created successfully" });
    } catch (error) {
        next(error);
    }
}

async function verifyAccount(req, res, next) {
    try {
        const { email, otp } = req.body;
        await authService.verifyAccount(email, otp);
        res.status(200).json({ message: "Account verified successfully" });
    } catch (error) {
        next(error);
    }
}
async function resendOtp(req, res, next) {
    try {
        const { email } = req.body;

        await authService.resendOtp(email);

        res.status(200).json({ message: "OTP sent successfully" });
    } catch (error) {
        next(error);
    }
}

async function login(req, res, next) {
    try {
        const { email, password } = req.body;
        const token = await authService.login(email, password);
        res.status(200).json({ message: "Login successfully", token });
    } catch (error) {
        next(error);
    }
}

export default { register, verifyAccount, resendOtp, login };
