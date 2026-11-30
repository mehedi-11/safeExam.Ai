const Notification = require('../models/Notification');

async function notifyAdmin({ title, message, category = 'User', severity = 'success' }) {
  try {
    await Notification.create({ title, message, category, severity });
  } catch (err) {
    console.error('[NotifyAdmin] Failed to create notification:', err.message);
  }
}

module.exports = notifyAdmin;
