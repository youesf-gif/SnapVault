import express from "express";
import { PORT } from "./common/config/config.js";
import { connectDB } from "./common/db/connection.js";
import { globalErrorHandler } from "./common/utils/error/globalErrorHandler.js";
import authRouter from "./app/auth/auth.route.js";
import albumRouter from "./app/album/album.route.js";
import userRouter from "./app/user/user.route.js";
import { photoRouter } from "./app/photo/photo.route.js";
const app = express();

await connectDB();
app.use(express.json());

app.use("/api/auth", authRouter);
app.use("/api/album", albumRouter);
app.use("/api/photo", photoRouter);
app.use("/api/user", userRouter);

app.get("/", (req, res) => {
    res.send("SnapVault server is running");
});

app.use(globalErrorHandler);

app.listen(PORT, () => {
    console.log(`server is running on port ${PORT}`);
});
