const express = require('express');
const app = express();
const port = 3000;

app.get('/', (req, res) => {
  res.send(`
    <h1>Welcome to PureWater Plant</h1>
    <p>Providing clean, mineral-rich drinking water.</p>
    <h3>Services:</h3>
    <ul>
      <li>20L Water Cans</li>
      <li>Fast Home Delivery</li>
    </ul>
  `);
});

app.listen(port, () => {

  console.log('Server running at http://localhost:3000');
});