function validateProduct(req, res, next) {
    const { code, name, price, stock } = req.body || {};

    if (typeof code !== "string" || !code.trim()) {
        return res.status(400).json({
            error: "Mã sản phẩm không được để trống"
        });
    }

    if (typeof name !== "string" || !name.trim()) {
        return res.status(400).json({
            error: "Tên sản phẩm không được để trống"
        });
    }

    if (!Number.isInteger(price) || price <= 0) {
        return res.status(400).json({
            error: "Giá sản phẩm phải là số nguyên dương"
        });
    }

    if (!Number.isInteger(stock) || stock < 0) {
        return res.status(400).json({
            error: "Tồn kho phải là số nguyên không âm"
        });
    }

    req.body = {
        code: code.trim().toUpperCase(),
        name: name.trim(),
        price,
        stock
    };

    next();
}

module.exports = validateProduct;