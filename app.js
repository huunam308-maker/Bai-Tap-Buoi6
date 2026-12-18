const express = require("express");
const app = express();

const bookRoutes = require("./routes/bookRoutes");
const taskRoutes = require("./routes/taskRoutes");
const productRoutes = require("./routes/productRoutes");

app.use(express.json());

app.get("/", (req, res) => {
    res.json({
        message: "Chào mừng đến hệ thống quản lý",
        endpoints: {
            books: "/books",
            tasks: "/tasks",
            products: "/products"
        }
    });
});

app.use("/books", bookRoutes);
app.use("/tasks", taskRoutes);
app.use("/products", productRoutes);

app.use((req, res) => {
    res.status(404).json({
        error: "Không tìm thấy đường dẫn"
    });
});

app.use((err, req, res, next) => {
    if (err.type === "entity.parse.failed") {
        return res.status(400).json({
            error: "Dữ liệu JSON không hợp lệ"
        });
    }

    res.status(500).json({
        error: "Lỗi máy chủ"
    });
});

const PORT = 3000;

app.listen(PORT, () => {
    console.log(`Máy chủ đang chạy tại http://localhost:${PORT}`);
});