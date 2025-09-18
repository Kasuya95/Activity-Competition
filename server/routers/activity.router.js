const express = require("express");
const router = express.Router();
// const  AuthMiddleware = require("../middleware/auth.jwt");

const activityController = require('../controllers/activity.controller')

router.post('/', activityController.create)
router.get('/', activityController.getAll)
router.get('/:id', activityController.getById)
router.put('/:id', activityController.updateById)
router.delete('/:id', activityController.deleteById)

module.exports = router