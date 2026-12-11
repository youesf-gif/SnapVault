import OTP from "../../common/db/models/OTP.js";

async function createOTP(userId, otp, expiresAt) {
    return OTP.create({
        userId,
        otp,
        expiresAt,
    });
}

async function findOTPByUserId(userId) {
    return OTP.findOne({ userId });
}

async function deleteOTP(userId) {
    return OTP.deleteOne({ userId });
}

async function deleteAllOTP(userId) {
    return OTP.deleteMany({ userId });
}

export default { createOTP, deleteOTP, deleteAllOTP, findOTPByUserId };
