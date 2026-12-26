
const express = require("express");

const app = express();
app.use(express.json());

let products = [
  {
    id: 101,
    name: "Wireless Headphones",
    price: 129.99,
    category: "Electronics",
    availability: true,
    region: "US-East"
  },
  {
    id: 102,
    name: "Smart Watch",
    price: 199.99,
    category: "Electronics",
    availability: true,
    region: "US-East"
}
];

let nextId = 103;

// Validate product fields
function isValidProduct(product) {
  return (
    typeof product.name === "string" &&
    product.name.trim() !== "" &&
    typeof product.price === "number" &&
    Number.isFinite(product.price) &&
    product.price >= 0 &&
    typeof product.category === "string" &&
    product.category.trim() !== "" &&
    typeof product.availability === "boolean" &&
    typeof product.region === "string" &&
    product.region.trim() !== ""
  );
}

// GET all products
app.get("/products", (req, res) => {
  res.status(200).json(products);
});

// GET product by ID
app.get("/products/:id", (req, res) => {
  const product = products.find(
    p => p.id === Number(req.params.id)
  );

  if (!product) {
    return res.status(404).json({
      message: "Product not found"
    });
  }

  res.status(200).json(product);
});

// POST create product
app.post("/products", (req, res) => {
  if (!isValidProduct(req.body)) {
    return res.status(400).json({
      message: "Invalid product data"
    });
  }

  const product = {
    id: nextId++,
    ...req.body
  };

  products.push(product);

  res.status(201).json(product);
});

// PUT update product
app.put("/products/:id", (req, res) => {
  const index = products.findIndex(
    p => p.id === Number(req.params.id)
  );

  if (index === -1) {
    return res.status(404).json({
      message: "Product not found"
    });
  }

  const updatedProduct = {
    ...products[index],
    ...req.body,
    id: products[index].id
  };

  if (!isValidProduct(updatedProduct)) {
    return res.status(400).json({
      message: "Invalid product data"
    });
  }

  products[index] = updatedProduct;

  res.status(200).json(updatedProduct);
});

// DELETE product
app.delete("/products/:id", (req, res) => {
  const index = products.findIndex(
    p => p.id === Number(req.params.id)
  );

  if (index === -1) {
    return res.status(404).json({
      message: "Product not found"
    });
  }

  products.splice(index, 1);

  res.status(204).send();
});

// Handle unexpected server errors
app.use((err, req, res, next) => {
  console.error(err);
  res.status(500).json({
    message: "Internal Server Error"
  });
});

const PORT = 3000;

if (require.main === module) {
  app.listen(PORT, () => {
    console.log(`Product service running  on port ${PORT}`);
  });
}
module.exports = app;