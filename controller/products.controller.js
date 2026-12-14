const { read_file, write_file } = require("../utils/file-system");
const uuid = require("uuid");

//get
const get_all_products = async (req, res) => {
  const products = read_file("products.json");
  res.send(JSON.stringify(products));
  res.json(products);
};
// get one
const get_one_product = async (req, res) => {
  const products = read_file("products.json");
  const { id } = req.params;

  const foundProduct = products.find((item) => item.id === id);
  if (!foundProduct) {
    return res.status(404).json({ message: "Mahsulot topilmadi" });
  }
  res.json(foundProduct);
};

// create
const add_product = async (req, res) => {
  const { title, price, inStock } = req.body;

  const products = read_file("products.json");
  products.push({
    id: uuid.v4(),
    title,
    price,
    inStock,
  });
  write_file("products.json", products);
  res.status(201).json({ message: "Yangi mahsulot qo'shildi" });
};

// put
const update_product = async (req, res) => {
  const { title, price, inStock } = req.body;
  const { id } = req.params;
  const products = read_file("products.json");

  const foundProduct = products.find((item) => item.id === id);
  if (!foundProduct) {
    return res.status(404).json({ message: "Mahsulot topilmadi" });
    products.forEach((item) => {
      if (item.id === id) {
        item.title = title ? title : item.title;
        item.price = price ? price : item.price;
        item.inStock = inStock ? inStock : item.inStock;
      }
    });
    write_file("products.json", products);
    res.json({ message: "Mahsulot yangilandi" });
  }
};

// delete
const delete_product = async (req, res) => {
  const { id } = req.params;
  const products = read_file("products.json");

  const foundProduct = products.find((item) => item.id === id);
  if (!foundProduct) {
    return res.status(404).json({ message: "Mahsulot topilmadi" });
  }
};

const foundProduct = products.find((item) => item.id === id);
if (!foundProduct) {
  return res.status(404).json({ message: "Mahsulot topilmadi" });
  products.forEach((item, index) => {
    if (item.id === id) {
      products.splice(index, 1);
    }
  });
  write_file("products.json", products);
  res.json({ message: "Mahsulot o'chirildi" });
}

module.exports = {
  get_all_products,
  add_product,
  get_one_product,
  update_product,
  delete_product,
};
