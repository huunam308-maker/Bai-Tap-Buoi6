const tasks = require("../services/taskService");

const missing = res => res.status(404).json({
    error: "Không tìm thấy công việc"
});

async function list(req, res) {
    const { status, priority } = req.query;

    if (status !== undefined &&
        !["todo", "doing", "done"].includes(status)) {
        return res.status(400).json({
            error: "Trạng thái không hợp lệ"
        });
    }

    if (priority !== undefined &&
        !["low", "medium", "high"].includes(priority)) {
        return res.status(400).json({
            error: "Độ ưu tiên không hợp lệ"
        });
    }

    res.json(await tasks.list(status, priority));
}

async function find(req, res) {
    const task = await tasks.find(Number(req.params.id));

    if (!task) {
        return missing(res);
    }

    res.json(task);
}

async function create(req, res) {
    const { title, priority } = req.body;

    const task = await tasks.create(
        title.trim(),
        priority
    );

    res.status(201).json(task);
}

async function update(req, res) {
    const id = Number(req.params.id);
    const task = await tasks.find(id);

    if (!task) {
        return missing(res);
    }

    const data = { ...req.body };

    const transitions = {
        todo: ["doing"],
        doing: ["todo", "done"],
        done: []
    };

    if ("status" in data && data.status !== task.status) {
        if (!transitions[task.status].includes(data.status)) {
            return res.status(409).json({
                error: "Không thể chuyển sang trạng thái này"
            });
        }
    }

    if ("title" in data) {
        data.title = data.title.trim();
    }

    const updatedTask = await tasks.update(id, data);

    res.json(updatedTask);
}

async function remove(req, res) {
    const id = Number(req.params.id);
    const task = await tasks.find(id);

    if (!task) {
        return missing(res);
    }

    if (task.status === "doing") {
        return res.status(409).json({
            error: "Không thể xóa công việc đang thực hiện"
        });
    }

    await tasks.remove(id);

    res.status(204).end();
}

module.exports = { list, find, create, update, remove };