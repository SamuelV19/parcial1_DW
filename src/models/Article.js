const mongoose = require('mongoose');

const articleSchema = new mongoose.Schema({
  title: String,
  description: String,
  price: Number
});

module.exports = mongoose.model('Article', articleSchema);