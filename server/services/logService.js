const ActivityLog = require('../models/ActivityLog');

const logActivity = async ({ userId, action, description, module, ipAddress = '' }) => {
  try {
    if (!userId || !action || !description || !module) return;
    await ActivityLog.create({
      user: userId,
      action,
      description,
      module,
      ipAddress,
    });
  } catch (error) {
    console.error('Error recording activity log:', error.message);
  }
};

module.exports = { logActivity };
