import User from "../../common/db/models/User.js";

async function createUser(userData) {
    const user = await User.create({
        userName: userData.userName,
        email: userData.email,
        password: userData.password,
    });
    const { password, createdAt, updatedAt, __v, ...safeUser } =
        user.toObject();
    return safeUser;
}

async function findUserByEmail(email) {
    return User.findOne({ email, isDeleted: false }).select("+password");
}

async function findUserById(id) {
    return User.findOne({ _id: id, isDeleted: false }).select("-password");
}

async function findUserByIdWithPassword(id) {
    return User.findOne({ _id: id, isDeleted: false }).select("+password");
}

async function updateUser(userId, updateData) {
    return User.findOneAndUpdate({ _id: userId }, updateData, {
        new: true,
        runValidators: true,
    }).select("-password");
}

async function deleteUser(userId) {
    return User.findOneAndUpdate(
        { _id: userId },
        { isDeleted: true, deletedAt: new Date() },
        {
            new: true,
            runValidators: true,
        },
    ).select("-password");
}

export default {
    createUser,
    findUserByEmail,
    updateUser,
    findUserById,
    findUserByIdWithPassword,
    deleteUser,
};
