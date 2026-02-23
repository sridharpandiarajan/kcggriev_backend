const express = require('express');
const router = express.Router();
const grievanceController = require('../controllers/grievance.controller');

// Create grievance
router.post('/', grievanceController.createGrievance);

// List grievances
router.get('/', grievanceController.getGrievances);

// Get by ID
router.get('/:id', grievanceController.getGrievanceById);

// Update grievance description
router.patch('/:id', grievanceController.updateGrievance);

// Update grievance status
router.post('/:id/status', grievanceController.updateStatus);

module.exports = router;
