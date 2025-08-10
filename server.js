const express = require('express');
const mongoose = require('mongoose');
const cors = require('cors');

const app = express();
const path = require('path');
app.use(express.static(path.join(__dirname, 'public')));
app.use(cors());
app.use(express.json());

const mongoURI = 'mongodb://127.0.0.1:27017/flavourfusionDB';

mongoose.connect(mongoURI)
  .then(() => console.log('✅ MongoDB Connected'))
  .catch(err => console.error('❌ MongoDB Error:', err));


const orderSchema = new mongoose.Schema({
  table: Number,
  items: [
    {
      name: String,
      price: Number,
      image: String,
      quantity: Number
    }
  ],
  total: Number,
  createdAt: {
    type: Date,
    default: Date.now
  }
});

const Order = mongoose.model('Order', orderSchema);


app.post('/api/orders', async (req, res) => {
  try {
    const { table, items, total } = req.body;
    console.log("Received order:", req.body);

    const newOrder = new Order({ table, items, total });
    await newOrder.save();

    res.json({ message: 'Order placed successfully!' });
  } catch (err) {
    console.error('Error saving order:', err);
    res.status(500).json({ message: 'Failed to place order' });
  }
});


app.get('/api/orders', async (req, res) => {
  try {
    const orders = await Order.find().sort({ createdAt: -1 }); 
    res.json(orders);
  } catch (error) {
    res.status(500).json({ message: "Failed to fetch orders", error });
  }
});


const RecommendationSchema = new mongoose.Schema({
  popular_item: String
});

const Recommendation = mongoose.model("Recommendation", RecommendationSchema);

const allMenuItems = [
  "Dragon Chicken", "Paneer Tikka", "Chicken 555", "Panner 65", "Tomato Soup",
  "Mushroom Soup", "Hot & Sour Soup", "Manchow Soup", "Aloo Gobi", "Kadai Vegetable",
  "Butter Chicken", "Mutton Rogan Josh", "Naan (Garlic,Butter,Cheese)", "Chicken Dum Biryani",
  "Kulcha", "Mutton Biryani", "Falooda", "Soft Drinks", "Lassi (Sweet, Salted, Mango)",
  "Nimbu Pani", "Ice Cream(Mango,Pista)", "Gulab Jamun", "Rasmalai", "Kulfi"
];


app.get("/api/recommendation", async (req, res) => {
  const orders = await Order.find().sort({ createdAt: -1 }); 

  if (orders.length < 5) {
    const randomIndex = Math.floor(Math.random() * allMenuItems.length);
    const randomItem = allMenuItems[randomIndex];
    return res.json({ popular_item: randomItem });
  } else {
    let itemCounter = {};

    for (let i = 0; i < 4 && i < orders.length; i++) {
      const order = orders[i];
      order.items.forEach(item => {
        if (!itemCounter[item.name]) {
          itemCounter[item.name] = 0;
        }
        itemCounter[item.name] += item.quantity;
      });
    }

    let mostPopularItem = null;
    let maxCount = 0;
    for (let itemName in itemCounter) {
      if (itemCounter[itemName] > maxCount) {
        mostPopularItem = itemName;
        maxCount = itemCounter[itemName];
      }
    }

    return res.json({ popular_item: mostPopularItem });
  }
});

const PORT = 5000;
app.listen(PORT, () => {
  console.log(`🚀 Server running on http://localhost:${PORT}`);
});
