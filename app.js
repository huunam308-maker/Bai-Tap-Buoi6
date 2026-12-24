import express from "express";
import bookRoutes from "./routes/bookRoutes.js";
import taskRoutes from "./routes/taskRoutes.js";
import productRoutes from "./routes/productRoutes.js";
import authRoutes from "./routes/authRoutes.js";
import * as database from "./config/database.js";
import User from "./models/User.js";

const app = express();

app.use(express.json());

app.get("/", (req, res) => {
    res.json({
        message: "Chào mừng đến hệ thống quản lý",
        endpoints: {
            books: "/books",
            tasks: "/tasks",
            products: "/products",
            register: "/api/auth/register",
            login: "/api/auth/login",
            logout: "/api/auth/logout",
            me: "/api/auth/me"
        }
    });
});

app.use("/books", bookRoutes);
app.use("/tasks", taskRoutes);
app.use("/products", productRoutes);
app.use("/api/auth", authRoutes);

app.use((req, res) => {
    res.status(404).json({
        error: "Không tìm thấy đường dẫn"
    });
});

app.use((error, req, res, next) => {
    if (res.headersSent) {
        return next(error);
    }

    if (error.type === "entity.parse.failed") {
        return res.status(400).json({
            error: "Dữ liệu JSON không hợp lệ"
        });
    }

    if (error.name === "ValidationError" ||
        error.name === "CastError") {
        return res.status(400).json({
            error: "Dữ liệu không hợp lệ"
        });
    }

    console.error(error.name);

    res.status(500).json({
        error: "Lỗi máy chủ"
    });
});

async function start() {
    try {
        if (!process.env.JWT_SECRET) {
            throw new Error("Thiếu JWT_SECRET");
        }

        await database.connect();
        await User.init();

        console.log("Kết nối MongoDB thành công");

        const port = process.env.PORT || 3000;

        app.listen(port, () => {
            console.log(`Máy chủ đang chạy tại http://localhost:${port}`);
        });
    } catch (error) {
        console.error(
            "Chưa khởi động được máy chủ:",
            error.message
        );

        process.exitCode = 1;
    }
}

start();