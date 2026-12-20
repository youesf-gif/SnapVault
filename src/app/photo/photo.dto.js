import zod from "zod";

export const createPhotoDTO = zod.object({
    title: zod.string().trim().min(1).max(100).optional(),
});

export const updatePhotoDTO = zod
    .object({
        title: zod.string().trim().min(1).max(100).optional(),
    })
    .refine(({ title }) => title, {
        message: "Title is required",
    });

export const photoQueryDTO = zod.object({
    page: zod.coerce.number().int().min(1).default(1),
    limit: zod.coerce.number().int().min(1).max(50).default(10),
    search: zod.string().trim().optional(),
});

export const photoParamsDTO = zod.object({
    photoId: zod.string().regex(/^[0-9a-fA-F]{24}$/, "Invalid photo ID"),
});
