const tasks = [];
let nextId = 1;

function list(status, priority) {
    return tasks.filter(task =>
        (!status || task.status === status) &&
        (!priority || task.priority === priority)
    );
}

function find(id) {
    return tasks.find(task => task.id === id);
}

function create(title, priority) {
    const task = {
        id: nextId++,
        title,
        priority,
        status: "todo"
    };

    tasks.push(task);
    return task;
}

function update(id, data) {
    const task = find(id);

    if (!task) {
        return null;
    }

    Object.assign(task, data);

    return task;
}

function remove(id) {
    const index = tasks.findIndex(task => task.id === id);

    if (index === -1) {
        return false;
    }

    tasks.splice(index, 1);
    return true;
}

module.exports = { list, find, create, update, remove };