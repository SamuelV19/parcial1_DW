const mongoose = require('mongoose');

const userSchema = new mongoose.Schema({
  username: { type: String, unique: true },
  password: String,
  role: { type: String, enum: ['admin', 'standard'], default: 'standard' }
});

module.exports = mongoose.model('User', userSchema);