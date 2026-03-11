const express = require('express');
const cors = require('cors');
const mongoose = require('mongoose');
const Person = require('./models/Person');

const app = express();
app.use(cors());
app.use(express.json());

mongoose.connect('mongodb://127.0.0.1:27017/accounting')
  .then(() => console.log('Connected to MongoDB locally'))
  .catch((err) => console.error('Error connecting to MongoDB:', err));

app.get('/api/persons', async (req, res) => {
  try {
    const persons = await Person.find().sort({ createdAt: -1 });
    res.json(persons);
  } catch (error) {
    res.status(500).json({ error: 'Failed to fetch persons' });
  }
});

app.post('/api/persons', async (req, res) => {
  try {
    const { name, number, amount } = req.body;
    const newPerson = new Person({ name, number, amount });
    const savedPerson = await newPerson.save();
    res.status(201).json(savedPerson);
  } catch (error) {
    res.status(400).json({ error: 'Failed to create person', details: error.message });
  }
});

app.put('/api/persons/:id', async (req, res) => {
  try {
    const { id } = req.params;
    const { amount, addAmount, name, number } = req.body;

    // Find the person first if we need to add to the existing amount
    const person = await Person.findById(id);
    if (!person) {
      return res.status(404).json({ error: 'Person not found' });
    }

    if (name !== undefined) person.name = name;
    if (number !== undefined) person.number = number;

    // User can update the amount directly or add to it
    if (addAmount !== undefined) {
      person.amount += Number(addAmount);
    } else if (amount !== undefined) {
      person.amount = Number(amount);
    }

    const updatedPerson = await person.save();
    res.json(updatedPerson);
  } catch (error) {
    res.status(400).json({ error: 'Failed to update person', details: error.message });
  }
});

app.delete('/api/persons/:id', async (req, res) => {
  try {
    const { id } = req.params;
    const deletedPerson = await Person.findByIdAndDelete(id);
    if (!deletedPerson) {
      return res.status(404).json({ error: 'Person not found' });
    }
    res.json({ message: 'Person deleted successfully' });
  } catch (error) {
    res.status(500).json({ error: 'Failed to delete person' });
  }
});

app.listen(3000, () => {
  console.log("Server listening at http://localhost:3000");
});