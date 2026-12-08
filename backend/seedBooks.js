// Load the 20 sample books from frontend/public/book.json into an empty database.
// Usage: node seedBooks.js   (does nothing if books already exist)
require('dotenv').config();
const mongoose = require('mongoose');
const Book = require('./src/books/book.model');
const samples = require('../frontend/public/book.json');

// Sample prices are in USD-like units (19.99); store them as VND (199.000đ).
const toVND = (p) => Math.round(p * 10) * 1000;

(async () => {
    await mongoose.connect(process.env.DB_URL || process.env.MONGODB_URI, { dbName: 'bookstore', serverSelectionTimeoutMS: 10000 });
    const count = await Book.countDocuments();
    if (count > 0) {
        console.log(`Skipped: database already has ${count} books.`);
    } else {
        const docs = samples.map(({ _id, ...b }) => ({
            ...b,
            oldPrice: toVND(b.oldPrice),
            newPrice: toVND(b.newPrice),
        }));
        await Book.insertMany(docs);
        console.log(`Inserted ${docs.length} sample books.`);
    }
    await mongoose.disconnect();
})().catch(async (err) => {
    console.error('Failed:', err.message);
    await mongoose.disconnect();
    process.exit(1);
});
