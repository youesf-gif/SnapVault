import zod from "zod";

const registerDto = zod.object({
    userName: zod.string().min(3).max(30).trim(),
    email: zod.email().trim().toLowerCase(),
    password: zod
        .string()
        .min(8)
        .regex(
            /^(?=.*[a-z])(?=.*[A-Z])(?=.*\d)(?=.*[@$!%*?&])[A-Za-z\d@$!%*?&]{8,}$/,
            {
                message:
                    "Password must be at least 8 characters long and contain at least one lowercase letter, one uppercase letter, one number, and one special character",
            },
        ),
});

const verifyAccountDto = zod.object({
    email: zod.email().trim().toLowerCase(),
    otp: zod
        .string()
        .length(6)
        .regex(/^[0-9]+$/),
});

const resendOtpDto = zod.object({
    email: zod.email().trim().toLowerCase(),
});

const loginDto = zod.object({
    email: zod.email().trim().toLowerCase(),
    password: zod.string().min(1),
});

export { registerDto, verifyAccountDto, resendOtpDto, loginDto };
