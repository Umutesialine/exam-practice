const db = require('../config/db');

// CREATE
exports.createEmployee = (req, res) => {
  const {
    employeeNumber,
    firstName,
    lastName,
    position,
    address,
    telephone,
    gender,
    hiredDate,
    departmentCode
  } = req.body;

  const sql = `
    INSERT INTO Employee 
    VALUES (?, ?, ?, ?, ?, ?, ?, ?, ?)
  `;

  db.query(sql, [
    employeeNumber,
    firstName,
    lastName,
    position,
    address,
    telephone,
    gender,
    hiredDate,
    departmentCode
  ], (err, result) => {
    if (err) return res.status(500).json(err);
    res.json({ message: "Employee created" });
  });
};

// READ
exports.getEmployees = (req, res) => {
  db.query("SELECT * FROM Employee", (err, result) => {
    if (err) return res.status(500).json(err);
    res.json(result);
  });
};