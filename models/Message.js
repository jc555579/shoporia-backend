const mongoose = require('mongoose');

const messageSchema = new mongoose.Schema({
  fullName: { type: String, required: true },
  email: { type: String, required: true },
  contactNumber: { type: String },
  messageText: { type: String, required: true },
  dateSent: { type: Date, default: Date.now }
});

module.exports = mongoose.model('Message', messageSchema);
