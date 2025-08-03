// controllers/support.controller.js

const supportModel = require("./support.model");

// Create support ticket
exports.createSupport = async (req, res) => {
  try {
    const { name, email, subject, message } = req.body;
    const support = new supportModel({ name, email, subject, message });
    await support.save();
    res.status(201).json({ success: true, message: 'Support ticket created.', data: support });
  } catch (err) {
    res.status(500).json({ success: false, message: 'Something went wrong.', error: err.message });
  }
};

// Get all support tickets
exports.getAllSupports = async (req, res) => {
  try {
    const supports = await supportModel.find().sort({ createdAt: -1 });
    res.json({ success: true, data: supports });
  } catch (err) {
    res.status(500).json({ success: false, message: 'Error fetching tickets.', error: err.message });
  }
};

// Update support status
exports.updateSupportStatus = async (req, res) => {
  try {
    const { id } = req.params;
    const { status } = req.body;
    const support = await supportModel.findByIdAndUpdate(id, { status }, { new: true });
    if (!support) return res.status(404).json({ success: false, message: 'Support ticket not found.' });
    res.json({ success: true, message: 'Status updated.', data: support });
  } catch (err) {
    res.status(500).json({ success: false, message: 'Error updating status.', error: err.message });
  }
};

// Delete support ticket
exports.deleteSupport = async (req, res) => {
  try {
    const { id } = req.params;
    const support = await supportModel.findByIdAndDelete(id);
    if (!support) return res.status(404).json({ success: false, message: 'Ticket not found.' });
    res.json({ success: true, message: 'Ticket deleted.' });
  } catch (err) {
    res.status(500).json({ success: false, message: 'Error deleting ticket.', error: err.message });
  }
};
