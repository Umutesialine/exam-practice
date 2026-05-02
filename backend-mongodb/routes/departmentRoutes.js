const express = require('express');

const insertDepartment = require('../controllers/departmentController');

const router = express.Router();

router.post('/addDepartment',insertDepartment);

module.exports = router;