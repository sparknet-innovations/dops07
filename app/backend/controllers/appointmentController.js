const Appointment = require('../models/Appointment');

// @desc    Create a new appointment
// @route   POST /api/appointments
// @access  Public
const createAppointment = async (req, res) => {
  try {
    const { name, email, date } = req.body;

    if (!name || !email || !date) {
      return res.status(400).json({ message: 'All fields are required' });
    }

    const newAppointment = new Appointment({ name, email, date });
    await newAppointment.save();

    res.status(201).json({ message: 'Appointment saved successfully', appointment: newAppointment });
  } catch (error) {
    console.error('❌ Appointment creation failed:', error.message);
    res.status(500).json({ message: 'Server error while booking appointment' });
  }
};

// @desc    Get all appointments
// @route   GET /api/appointments
// @access  Public
const getAppointments = async (req, res) => {
  try {
    const appointments = await Appointment.find().sort({ date: 1 }); // Sorted by date
    res.status(200).json(appointments);
  } catch (error) {
    console.error('❌ Error fetching appointments:', error.message);
    res.status(500).json({ message: 'Server error while fetching appointments' });
  }
};

module.exports = {
  createAppointment,
  getAppointments,
};
