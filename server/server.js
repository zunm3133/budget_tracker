const express = require('express');
const mongoose = require('mongoose');
const cors = require('cors');
require('dotenv').config();

const app = express();

// Middleware
app.use(express.json());
app.use(cors());

// MongoDB Connection (Replace with your URI in .env)
mongoose.connect(process.env.MONGO_URI || 'mongodb://localhost:27017/budgetDB')
  .then(() => console.log("MongoDB Connected"))
  .catch(err => console.log(err));

// Transaction Model
const TransactionSchema = new mongoose.Schema({
  text: String,
  amount: Number,
  category: String,
  createdAt: { type: Date, default: Date.now }
});

const Transaction = mongoose.model('Transaction', TransactionSchema);

// API Routes
app.get('/api/transactions', async (req, res) => {
  const transactions = await Transaction.find().sort({ createdAt: -1 });
  res.json(transactions);
});

app.post('/api/transactions', async (req, res) => {
  const newTransaction = new Transaction(req.body);
  const saved = await newTransaction.save();
  res.status(201).json(saved);
});

const PORT = 5000;
app.listen(PORT, () => console.log(`Server running on port ${PORT}`));