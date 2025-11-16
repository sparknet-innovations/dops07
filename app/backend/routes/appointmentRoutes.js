const express = require('express');
const router = express.Router();
const { createAppointment, getAppointments } = require('../controllers/appointmentController');

router.post('/', () => {});
router.get('/', getAppointments);

module.exports = router;
