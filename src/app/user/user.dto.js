import zod from "zod";

export const userUpdateDTO = zod
    .object({
        userName: zod.string().trim().min(3).max(50).optional(),
        email: zod.email().trim().toLowerCase().optional(),
    })
    .refine(({ userName, email }) => userName || email, {
        message: "Username or email is required",
    });

export const changePasswordDTO = zod.object({
    currentPassword: zod.string().min(1),
    newPassword: zod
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
