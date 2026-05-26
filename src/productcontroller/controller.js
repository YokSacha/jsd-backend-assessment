import Product from "../modules/productModel.js";

export const getAllProducts = async (req, res, next) => {
    try {
        const { name, sort } = req.query;
        const filter = {};
        if (name) {
            filter.name = { $regex: name, $options: 'i' };
        }

        let query = Product.find(filter);
        if (sort === 'price') {
            query = query.sort({ price: 1 });
        } else if (sort === '-price') {
            query = query.sort({ price: -1 });
        }

        const products = await query;
        res.json(products);
    } catch (error) {
        next(error);
    }
};

export const getProductById = async (req, res, next) => {
    try {
        const product = await Product.findById(req.params.id);
        if (!product) {
            const err = new Error('Product not found');
            err.status = 404;
            throw err;
        }
        res.status(200).json(product);
    } catch (error) {
        next(error);
    }
};


export const createProduct = async (req, res, next) => {
    try {
        const newProduct = await Product.create(req.body);
        res.status(201).json(newProduct);
    } catch (error) {
        next(error);
    }
};


export const updateProduct = async (req, res, next) => {
    try {
        const updatedProduct = await Product.findByIdAndUpdate(
            req.params.id,
            req.body,
            { new: true, runValidators: true }
        );
        if (!updatedProduct) {
            const err = new Error('Product not found');
            err.status = 404;
            return next(err);
        }
        res.status(200).json(updatedProduct);
    } catch (error) {
        next(error);
    }
};


export const deleteProduct = async (req, res, next) => {
    try {
        const deleted = await Product.findByIdAndDelete(req.params.id);
        if (!deleted) {
            const err = new Error('Product not found');
            err.status = 404;
            throw err;
        }
        res.status(200).json(deleted);
    } catch (error) {
        next(error);
    }
};