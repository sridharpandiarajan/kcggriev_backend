const express = require('express');
const router = express.Router();

// 👇 THIS FILE MUST EXIST
const grievanceRoutes = require('./grievance.routes');

router.use('/grievances', grievanceRoutes);

module.exports = router;
