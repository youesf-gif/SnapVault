import { Schema, model } from "mongoose";

const schema = new Schema(
    {
        userId: {
            type: Schema.Types.ObjectId,
            ref: "User",
            required: true,
        },
        otp: {
            type: String,
            required: true,
        },
        expiresAt: {
            type: Date,
            required: true,
            index: { expires: 0 },
        },
    },
    {
        timestamps: {
            updatedAt: false,
        },
    },
);

const OTP = model("OTP", schema);

export default OTP;
