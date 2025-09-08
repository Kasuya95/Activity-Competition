const express = require("express");
const router = express.Router();
const  AuthMiddleware = require("../middleware/auth.jwt");

const activityController = require('../controllers/activity.controller')

router.post('/', activityController.createActivity)
router.get('/', activityController.getAllActivities)
router.get('/:id', activityController.getActivityById)
router.put('/:id', activityController.updateActivity)
router.delete('/:id', activityController.deleteActivity)

module.exports = router