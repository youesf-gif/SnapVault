import { Router } from "express";
import userController from "./user.controller.js";
import validationMiddleware from "../../middleware/validation.middleware.js";
import { userUpdateDTO, changePasswordDTO } from "./user.dto.js";
import authMiddleware from "../../middleware/auth.middleware.js";

const userRouter = Router();

userRouter.get("/me", authMiddleware, userController.getMe);
userRouter.patch(
    "/me",
    authMiddleware,
    validationMiddleware(userUpdateDTO),
    userController.updateMe,
);
userRouter.patch(
    "/password",
    authMiddleware,
    validationMiddleware(changePasswordDTO),
    userController.changePassword,
);
userRouter.delete("/me", authMiddleware, userController.deleteMe);

export default userRouter;
