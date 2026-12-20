import { Router } from "express";
import photoController from "./photo.controller.js";
import upload from "../../common/utils/multer/multer.js";
import authMiddleware from "../../middleware/auth.middleware.js";
import validationMiddleware from "../../middleware/validation.middleware.js";
import { albumParamsDTO } from "../album/album.dto.js";
import { fileValidation } from "../../middleware/fileValidation.middleware.js";
import {
    createPhotoDTO,
    photoParamsDTO,
    photoQueryDTO,
    updatePhotoDTO,
} from "./photo.dto.js";

const photoMergeRouter = Router({ mergeParams: true });
const photoRouter = Router();

photoMergeRouter.post(
    "/",
    authMiddleware,
    validationMiddleware(null, null, albumParamsDTO),
    upload.single("file"),
    fileValidation,
    validationMiddleware(createPhotoDTO),
    photoController.uploadPhoto,
);

photoMergeRouter.get(
    "/",
    authMiddleware,
    validationMiddleware(null, photoQueryDTO, albumParamsDTO),
    photoController.getAllPhoto,
);

photoRouter.get(
    "/:photoId",
    authMiddleware,
    validationMiddleware(null, null, photoParamsDTO),
    photoController.getPhotoById,
);

photoRouter.patch(
    "/:photoId",
    authMiddleware,
    validationMiddleware(updatePhotoDTO, null, photoParamsDTO),
    photoController.updatePhoto,
);

photoRouter.delete(
    "/:photoId",
    authMiddleware,
    validationMiddleware(null, null, photoParamsDTO),
    photoController.deletePhoto,
);

export { photoMergeRouter, photoRouter };
