const Message = require('../models/Message');

// POST - Customer sends a message
const createMessage = async (req, res) => {
  try {
    const { fullName, email, contactNumber, messageText } = req.body;

    // basic validation
    if (!fullName || !email || !messageText) {
      return res.status(400).json({ message: 'Please fill in all required fields.' });
    }

    const newMessage = await Message.create({
      fullName,
      email,
      contactNumber,
      messageText,
    });

    res.status(201).json({ message: 'Message sent successfully', data: newMessage });
  } catch (err) {
    res.status(500).json({ message: 'Server error', error: err.message });
  }
};

// GET - Admin retrieves all messages
const getAllMessages = async (req, res) => {
  try {
    // sorted by latest date
    const messages = await Message.find().sort({ dateSent: -1 });
    res.status(200).json({ count: messages.length, messages });
  } catch (err) {
    res.status(500).json({ message: 'Server error', error: err.message });
  }
};

// DELETE - Admin deletes a message by ID
const deleteMessage = async (req, res) => {
  try {
    const message = await Message.findByIdAndDelete(req.params.id);
    if (!message) {
      return res.status(404).json({ message: 'Message not found' });
    }
    res.status(200).json({ message: 'Message deleted successfully' });
  } catch (err) {
    res.status(500).json({ message: 'Server error', error: err.message });
  }
};

module.exports = {
  createMessage,
  getAllMessages,
  deleteMessage
};
