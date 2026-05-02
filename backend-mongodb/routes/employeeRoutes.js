const express = require('express');

const insertEmployee = require('../controllers/employeeController');

const router = express.Router();

router.post('/addEmployee',insertEmployee);

module.exports = router;