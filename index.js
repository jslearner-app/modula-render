const express = require("express");
const app = express();

app.use(express.json());

// Home page
app.get("/", (req, res) => {
  res.send("<h1>🛒 Modula Dropshipping Store</h1><p>Store is running</p>");
});

// Products API
app.get("/api/products", (req, res) => {
  res.json([
    { id: 1, name: "Wireless Earbuds", price: 29.99 },
    { id: 2, name: "Smart Watch", price: 49.99 },
    { id: 3, name: "Phone Stand", price: 9.99 }
  ]);
});

const PORT = process.env.PORT || 3000;

app.listen(PORT, () => {
  console.log(`Server running on port ${PORT}`);
});
