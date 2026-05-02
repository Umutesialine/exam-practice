const express = require('express');

const {insertSalary,selectSalary,deleteSalary,editSalary} = require('../controllers/salaryController');

const router = express.Router();

router.post('/addSalary',insertSalary);
router.get('/getSalary',selectSalary);
router.delete('/deleteSalary/:id',deleteSalary);
router.put('/updateSalary/:id',editSalary);

module.exports = router;