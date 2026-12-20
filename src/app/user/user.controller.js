import userService from "./user.service.js";

async function getMe(req, res, next) {
    try {
        const userId = req.user.id;
        const user = await userService.getMe(userId);
        res.status(200).json({
            status: "success",
            data: user,
        });
    } catch (err) {
        next(err);
    }
}

async function updateMe(req, res, next) {
    try {
        const userId = req.user.id;
        const user = await userService.updateMe(userId, req.body);
        res.status(200).json({
            status: "success",
            data: user,
        });
    } catch (err) {
        next(err);
    }
}

async function changePassword(req, res, next) {
    try {
        const userId = req.user.id;
        const { currentPassword, newPassword } = req.body;
        const user = await userService.changePassword(
            userId,
            currentPassword,
            newPassword,
        );
        res.status(200).json({
            status: "success",
            data: user,
        });
    } catch (err) {
        next(err);
    }
}

async function deleteMe(req, res, next) {
    try {
        const userId = req.user.id;
        await userService.deleteMe(userId);
        res.status(200).json({
            status: "success",
            message: "User deleted successfully",
        });
    } catch (error) {
        next(error);
    }
}

export default {
    getMe,
    updateMe,
    changePassword,
    deleteMe,
};
