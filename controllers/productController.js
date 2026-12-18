const products = require("../services/productService");

const missing = res => res.status(404).json({
    error: "Không tìm thấy sản phẩm"
});

async function list(req, res) {
    const { q, inStock } = req.query;

    if (q !== undefined && typeof q !== "string") {
        return res.status(400).json({
            error: "Từ khóa tìm kiếm phải là chuỗi"
        });
    }

    if (inStock !== undefined &&
        !["true", "false"].includes(inStock)) {
        return res.status(400).json({
            error: "Giá trị lọc tồn kho không hợp lệ"
        });
    }

    res.json(await products.list(q, inStock));
}

async function find(req, res) {
    const product = await products.find(Number(req.params.id));

    if (!product) {
        return missing(res);
    }

    res.json(product);
}

async function create(req, res) {
    const data = req.body;

    if (await products.existsCode(data.code)) {
        return res.status(409).json({
            error: "Mã sản phẩm đã tồn tại"
        });
    }

    const product = await products.create(data);

    res.status(201).json(product);
}

async function update(req, res) {
    const id = Number(req.params.id);
    const product = await products.find(id);

    if (!product) {
        return missing(res);
    }

    const data = req.body;

    if (await products.existsCode(data.code, id)) {
        return res.status(409).json({
            error: "Mã sản phẩm đã tồn tại"
        });
    }

    const updatedProduct = await products.update(id, data);

    res.json(updatedProduct);
}

async function remove(req, res) {
    const id = Number(req.params.id);

    if (!await products.remove(id)) {
        return missing(res);
    }

    res.status(204).end();
}

module.exports = { list, find, create, update, remove };