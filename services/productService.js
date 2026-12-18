const products = [
    {
        id: 1,
        code: "SP01",
        name: "Sổ tay",
        price: 25000,
        stock: 10
    },
    {
        id: 2,
        code: "SP02",
        name: "Bút bi",
        price: 5000,
        stock: 0
    }
];

let nextId = 3;

function list(q, inStock) {
    const keyword = (q || "").trim().toLowerCase();

    return products.filter(product =>
        product.name.toLowerCase().includes(keyword) &&
        (inStock !== "true" || product.stock > 0)
    );
}

function find(id) {
    return products.find(product => product.id === id);
}

function existsCode(code, id) {
    return products.some(product =>
        product.code === code && product.id !== id
    );
}

function create(data) {
    const product = {
        id: nextId++,
        ...data
    };

    products.push(product);

    return product;
}

function update(id, data) {
    const product = find(id);

    if (!product) {
        return null;
    }

    Object.assign(product, data);

    return product;
}

function remove(id) {
    const index = products.findIndex(product => product.id === id);

    if (index === -1) {
        return false;
    }

    products.splice(index, 1);

    return true;
}

module.exports = {
    list,
    find,
    existsCode,
    create,
    update,
    remove
};