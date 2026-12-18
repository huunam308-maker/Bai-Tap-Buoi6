const priorities = ["low", "medium", "high"];
const statuses = ["todo", "doing", "done"];

function validateCreate(req, res, next) {
    const { title, priority } = req.body || {};

    if (typeof title !== "string" || !title.trim()) {
        return res.status(400).json({
            error: "Tiêu đề không được để trống"
        });
    }

    if (!priorities.includes(priority)) {
        return res.status(400).json({
            error: "Độ ưu tiên không hợp lệ"
        });
    }

    next();
}

function validateUpdate(req, res, next) {
    const data = req.body;
    const allowedFields = ["title", "priority", "status"];

    if (!data || typeof data !== "object" ||
        Array.isArray(data) || Object.keys(data).length === 0) {
        return res.status(400).json({
            error: "Phải có ít nhất một trường cần cập nhật"
        });
    }

    if (Object.keys(data).some(key => !allowedFields.includes(key))) {
        return res.status(400).json({
            error: "Trường cập nhật không hợp lệ"
        });
    }

    if ("title" in data &&
        (typeof data.title !== "string" || !data.title.trim())) {
        return res.status(400).json({
            error: "Tiêu đề không được để trống"
        });
    }

    if ("priority" in data && !priorities.includes(data.priority)) {
        return res.status(400).json({
            error: "Độ ưu tiên không hợp lệ"
        });
    }

    if ("status" in data && !statuses.includes(data.status)) {
        return res.status(400).json({
            error: "Trạng thái không hợp lệ"
        });
    }

    next();
}

module.exports = { validateCreate, validateUpdate };