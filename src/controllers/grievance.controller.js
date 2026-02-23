const grievanceService = require('../services/grievance.service');

const createGrievance = async (req, res, next) => {
  try {
    const grievance = await grievanceService.create(req.user, req.body);
    res.status(201).json({
      success: true,
      message: 'Grievance created successfully',
      data: grievance || null
    });
  } catch (err) {
    next(err);
  }
};

const getGrievances = async (req, res, next) => {
  try {
    const data = await grievanceService.list(req.user);
    res.json({ success: true, data });
  } catch (err) {
    next(err);
  }
};

const getGrievanceById = async (req, res, next) => {
  try {
    const data = await grievanceService.getById(req.user, req.params.id);
    res.json({ success: true, data });
  } catch (err) {
    next(err);
  }
};

const updateGrievance = async (req, res, next) => {
  try {
    const data = await grievanceService.update(
      req.user,
      req.params.id,
      req.body
    );
    res.json({ success: true, data });
  } catch (err) {
    next(err);
  }
};

const updateStatus = async (req, res, next) => {
  try {
    const { status_id } = req.body;

    const data = await grievanceService.updateStatus(
      req.user,
      req.params.id,
      status_id
    );

    res.json({
      success: true,
      message: 'Grievance status updated',
      data
    });
  } catch (err) {
    next(err);
  }
};

module.exports = {
  createGrievance,
  getGrievances,
  getGrievanceById,
  updateGrievance,
  updateStatus
};
