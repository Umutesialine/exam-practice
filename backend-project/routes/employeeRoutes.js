const express = require('express');
const router = express.Router();
const controller = require('../controllers/employeeController');
const checkAuthentication = require('../middleware/authMiddleware');

router.post('/', checkAuthentication.checkAuth,controller.createEmployee);
router.get('/',checkAuthentication.checkAuth, controller.getEmployees);

module.exports = router;