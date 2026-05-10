const express = require('express');
const cors = require('cors');

const app = express();
app.use(cors());
app.use(express.json());

const products = [
  { id: 1, name: 'Mobile', price: 15000 },
  { id: 2, name: 'Laptop', price: 50000 },
  { id: 3, name: 'Headphones', price: 2000 }
];

app.get('/api/products', (req, res) => {
  res.json(products);
});

app.listen(5000, () => console.log('Server chalu ho gaya!'));