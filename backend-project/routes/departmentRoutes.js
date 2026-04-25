const express = require('express');
const router = express.Router();
const controller = require('../controllers/departmentController');
const checkAuthentication = require('../middleware/authMiddleware');

router.post('/',checkAuthentication.checkAuth, controller.createDepartment);
router.get('/',checkAuthentication.checkAuth, controller.getDepartments);

module.exports = router;