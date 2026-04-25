const db = require('../config/db');

// CREATE
exports.createDepartment = (req, res) => {
  const { departmentCode, departmentName, grossSalary } = req.body;

  const sql = "INSERT INTO Department VALUES (?, ?, ?)";
  db.query(sql, [departmentCode, departmentName, grossSalary], (err, result) => {
    if (err) return res.status(500).json(err);
    res.json({ message: "Department created" });
  });
};

// READ
exports.getDepartments = (req, res) => {
  db.query("SELECT * FROM Department", (err, result) => {
    if (err) return res.status(500).json(err);
    res.json(result);
  });
};