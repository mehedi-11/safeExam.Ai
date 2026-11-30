const mongoose = require('mongoose');

const notificationSchema = new mongoose.Schema({
  title: { type: String, required: true },
  message: { type: String, required: true },
  category: {
    type: String,
    enum: ['User', 'Exam', 'Event', 'Registration', 'Security'],
    default: 'User',
  },
  severity: {
    type: String,
    enum: ['success', 'warning', 'error'],
    default: 'success',
  },
  read: { type: Boolean, default: false },
  created_at: { type: Date, default: Date.now },
});

module.exports = mongoose.model('Notification', notificationSchema);
