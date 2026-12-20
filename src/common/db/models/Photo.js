import { Schema, model } from "mongoose";

const schema = new Schema(
    {
        title: {
            type: String,
            trim: true,
            required: true,
        },
        description: {
            type: String,
            trim: true,
            default: "",
        },
        url: {
            type: String,
            required: true,
        },
        fileId: {
            type: String,
            required: true,
        },
        size: Number,
        mimeType: String,
        albumId: {
            type: Schema.Types.ObjectId,
            ref: "Album",
            required: true,
        },
        uploadedBy: {
            type: Schema.Types.ObjectId,
            ref: "User",
            required: true,
        },
    },
    {
        timestamps: true,
    },
);

const Photo = model("Photo", schema);

export default Photo;
