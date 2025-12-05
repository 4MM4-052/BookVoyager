// backend/routes/api.js
const router = require('express').Router();
const reminderController = require('../controllers/reminder.controller'); 

// Tuyến đường này sẽ tạo ra: /api/reminders/send-email
router.post('/reminders/send-email', reminderController.sendOverdueReminder); 

module.exports = router;