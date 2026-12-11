import express from "express";
import { PORT } from "./common/config/config.js";
import { connectDB } from "./common/db/connection.js";
import { globalErrorHandler } from "./common/utils/error/globalErrorHandler.js";
import authRouter from "./app/auth/auth.route.js";
const app = express();

await connectDB();
app.use(express.json());

app.use("/api/auth", authRouter);

app.get("/", (req, res) => {
    res.send("SnapVault server is running");
});

app.use(globalErrorHandler);

app.listen(PORT, () => {
    console.log(`server is running on port ${PORT}`);
});

// أخطاء في الموديلات والـ DTO والـ Validation
