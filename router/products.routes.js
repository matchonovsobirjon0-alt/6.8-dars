const { Router } = require("express");
const {
  get_all_products,
  add_product,
  get_one_product,
  update_product,
} = require("../controller/products.controller");

const productsRouter = Router();

productsRouter.get("/get_all_products", get_all_products);
productsRouter.get("/get_one_product/:id", get_one_product);
productsRouter.post("/add_product", add_product);
productsRouter.put("/update_product/:id", update_product);
productsRouter.delete("/delete_product/:id", delete_product);
module.exports = productsRouter;
