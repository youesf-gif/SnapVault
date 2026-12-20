import { AppError } from "../../common/utils/error/error.js";
import { deleteFile } from "../../common/utils/imageKit/imageKit.js";
import {
    comparePassword,
    hashPassword,
} from "../../common/utils/password/hashPassword.js";
import albumRepo from "../album/album.repository.js";
import photoRepo from "../photo/photo.repository.js";
import userRepository from "./user.repository.js";

async function getMe(userId) {
    return userRepository.findUserById(userId);
}

async function updateMe(userId, updateData) {
    if (updateData.email) {
        const existingUser = await userRepository.findUserByEmail(
            updateData.email,
        );
        if (existingUser && existingUser._id.toString() !== userId.toString()) {
            throw new AppError("Email already in use", 409);
        }
    }
    return userRepository.updateUser(userId, updateData);
}

async function changePassword(userId, currentPassword, newPassword) {
    const user = await userRepository.findUserByIdWithPassword(userId);
    if (!user) {
        throw new AppError("User not found", 404);
    }
    const isPasswordValid = await comparePassword(
        currentPassword,
        user.password,
    );
    if (!isPasswordValid) {
        throw new AppError("Invalid password", 400);
    }
    const updatedPassword = await hashPassword(newPassword);
    return userRepository.updateUser(userId, { password: updatedPassword });
}

async function deleteMe(userId) {
    const photos = await photoRepo.getAllPhotosByUserId(userId);

    await Promise.all(photos.map((photo) => deleteFile(photo.fileId)));

    await photoRepo.deleteAllPhotoByUserId(userId);

    await albumRepo.deleteAllAlbumByUserId(userId);

    return await userRepository.deleteUser(userId);
}

export default {
    getMe,
    updateMe,
    deleteMe,
    changePassword,
};
