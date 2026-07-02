const Product = require('../model/productModel');
const cloudinary = require('../config/cloudinary')

const createProduct = async (req, res) => {
    let imageUrl = null;
    if (req.file) {
        const result = await cloudinary.uploader.upload(
            `data:${req.file.mimetype};base64,${req.file.buffer.toString("base64")}`,
            {
                folder: "producnts",
            }
            );
        imageUrl = result.secure_url;
    }
    try {
        const newProduct = await Product.create({ ...req.body, imageUrl });
        res.status(201).json(newProduct);
    } catch (error) {
        res.status(400).json({
            message: error.message
        });
    }
};

const getProduct = async (req, res) => {
    try {
        const products = await Product.find();
        res.status(200).json(products);
    } catch (error) {
        res.status(500).json({
            message: error.message
        });
    }   
};

const putProduct = async (req, res) => {

    try {
        let data = { ...req.body }; 
        // check if an image file is uploaded
        if (req.file) {
        const result = await cloudinary.uploader.upload(`data:${req.file.mimetype};base64,
            ${req.file.buffer.toString("base64")}`,
                
            {
                folder: "products",
                //  optional: specify a folder in cloudinary

            });
            data.image = result.secure_url;
        }    

        const updatedProduct = await Product.findOneAndUpdate(
            { _id: req.params.id },
            data,
            { new: true }
        );

        if (!updatedProduct) {
            return res.status(404).json({
                message: "Product not found"
            });
        }

        res.status(200).json(updatedProduct);
    } catch (error) {
        res.status(500).json({
            message: error.message
        });
    }
};

const deleteProduct = async (req, res) => {
    try {
        const deletedProduct = await Product.findOneAndDelete({
            _id: req.params.id
        });

        if (!deletedProduct) {
            return res.status(404).json({
                message: "Product not found"
            });
        }

        res.status(200).json({
            message: "Product deleted successfully"
        });
    } catch (error) {
        res.status(500).json({
            message: error.message
        });
    }
};

module.exports = {
    createProduct,
    getProduct,
    putProduct,
    deleteProduct
};