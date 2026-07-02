const express = require("express");
const { createProduct, getProduct, putProduct, deleteProduct} = require("../controllers/productController");
const upload = require("../middleware/upload");
const router = express.Router();




router.post("/", upload.single("image"), createProduct);

router.get("/", getProduct);

router.put("/:id", upload.single("image"), putProduct);

router.delete("/:id", deleteProduct);

module.exports = router;