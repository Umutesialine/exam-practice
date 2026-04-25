const express = require('express');
const router = express.Router();
const controller = require('../controllers/salaryController');
const checkAuthentication = require('../middleware/authMiddleware');

router.post('/', checkAuthentication.checkAuth, controller.createSalary);
router.get('/', checkAuthentication.checkAuth, controller.getSalaries);
router.put('/:id', checkAuthentication.checkAuth,controller.updateSalary);
router.delete('/:id',checkAuthentication.checkAuth, controller.deleteSalary);
router.get('/report', checkAuthentication.checkAuth, controller.getMonthlyReport);

module.exports = router;