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
    return User.findOne({ _id: id, isDeleted: false }).select({
        password: 0,
        createdAt: 0,
        updatedAt: 0,
        __v: 0,
    });
}

async function updateUser(userId, updateData) {
    return User.findOneAndUpdate({ _id: userId }, updateData, {
        new: true,
    }).select({ password: 0, createdAt: 0, updatedAt: 0, __v: 0 });
}

export default { createUser, findUserByEmail, updateUser, findUserById };
