const Notification = require('../models/Notification');

const sendNotification = async ({ userId, title, message, type = 'info', link = '' }) => {
  try {
    if (!userId || !title || !message) return null;
    return await Notification.create({
      user: userId,
      title,
      message,
      type,
      link,
    });
  } catch (error) {
    console.error('Error creating notification:', error.message);
    return null;
  }
};

const sendBulkNotification = async (userIds, { title, message, type = 'info', link = '' }) => {
  try {
    const docs = userIds.map((userId) => ({
      user: userId,
      title,
      message,
      type,
      link,
    }));
    return await Notification.insertMany(docs);
  } catch (error) {
    console.error('Error creating bulk notifications:', error.message);
    return null;
  }
};

module.exports = { sendNotification, sendBulkNotification };
