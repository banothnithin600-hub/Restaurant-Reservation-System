require('dotenv').config();
const mongoose = require('mongoose');
const connectDB = require('../config/db');
const Table = require('../models/Table');

const tables = [
  { tableNumber: 1, capacity: 2 },
  { tableNumber: 2, capacity: 4 },
  { tableNumber: 3, capacity: 6 },
  { tableNumber: 4, capacity: 2 },
  { tableNumber: 5, capacity: 8 },
];

const seedTables = async () => {
  try {
    await connectDB();

    await Table.deleteMany(); // clear existing tables first
    await Table.insertMany(tables);

    console.log('Tables seeded successfully:');
    console.table(tables);

    process.exit(0); // exit cleanly
  } catch (error) {
    console.error('Seeding failed:', error.message);
    process.exit(1);
  }
};

seedTables();