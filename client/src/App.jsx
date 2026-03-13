import React, { useState, useEffect } from 'react';
import axios from 'axios';
import { PieChart, Pie, Cell, ResponsiveContainer, Tooltip } from 'recharts';

const App = () => {
  const [transactions, setTransactions] = useState([]);
  const [form, setForm] = useState({ text: '', amount: '', category: 'Food' });

  // Fetch data from backend
  useEffect(() => {
    axios.get('http://localhost:5000/api/transactions')
      .then(res => setTransactions(res.data));
  }, []);

  const handleSubmit = async (e) => {
    e.preventDefault();
    const res = await axios.post('http://localhost:5000/api/transactions', form);
    setTransactions([res.data, ...transactions]);
    setForm({ text: '', amount: '', category: 'Food' });
  };

  // Prepare data for the Pie Chart
  const chartData = transactions.reduce((acc, curr) => {
    const found = acc.find(item => item.name === curr.category);
    if (found) found.value += Math.abs(curr.amount);
    else acc.push({ name: curr.category, value: Math.abs(curr.amount) });
    return acc;
  }, []);

  const COLORS = ['#0088FE', '#00C49F', '#FFBB28', '#FF8042'];

  return (
    <div style={{ padding: '2rem', fontFamily: 'sans-serif' }}>
      <h1>Budget Tracker</h1>
      
      <form onSubmit={handleSubmit}>
        <input placeholder="Description" value={form.text} onChange={e => setForm({...form, text: e.target.value})} required />
        <input type="number" placeholder="Amount" value={form.amount} onChange={e => setForm({...form, amount: e.target.value})} required />
        <select value={form.category} onChange={e => setForm({...form, category: e.target.value})}>
          <option>Food</option>
          <option>Rent</option>
          <option>Salary</option>
          <option>Entertainment</option>
        </select>
        <button type="submit">Add</button>
      </form>

      <div style={{ width: '100%', height: 300 }}>
        <ResponsiveContainer>
          <PieChart>
            <Pie data={chartData} dataKey="value" nameKey="name" cx="50%" cy="50%" outerRadius={80} label>
              {chartData.map((entry, index) => <Cell key={`cell-${index}`} fill={COLORS[index % COLORS.length]} />)}
            </Pie>
            <Tooltip />
          </PieChart>
        </ResponsiveContainer>
      </div>

      <ul>
        {transactions.map(t => (
          <li key={t._id}>{t.text}: <span style={{ color: t.amount > 0 ? 'green' : 'red' }}>${t.amount}</span></li>
        ))}
      </ul>
    </div>
  );
};

export default App;