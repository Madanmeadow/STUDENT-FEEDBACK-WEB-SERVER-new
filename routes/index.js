const express = require('express');
const router = express.Router();

// Home page route
router.get('/', (req, res) => {
res.render('index', {
title: 'Feedback Application',
author: 'RAMADAN AMIN',
timePageLoadedAt: new Date(),
});
});

// Feedback form route
router.get('/feedback-form', (req, res) => {
res.render('student_feedback_form');
});

// Handle feedback form submission
router.post('/submit-feedback', (req, res) => {
const formData = req.body; // for POST requests
console.log('Form Data Received:', formData);

// Render thank_you.hbs and show form data
res.render('thank_you', {
name: formData.name,
email: formData.email,
comments: formData.comments,
currentStudent: formData['current-student'],
});
});

module.exports = router;