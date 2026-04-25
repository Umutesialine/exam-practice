const db = require('../config/db');

// CREATE
exports.createSalary = (req, res) => {
  const {
    grossSalary,
    totalDeduction,
    netSalary,
    month,
    employeeNumber,
    departmentCode
  } = req.body;

  const sql = `
    INSERT INTO Salary 
    (grossSalary, totalDeduction, netSalary, month, employeeNumber, departmentCode)
    VALUES (?, ?, ?, ?, ?, ?)
  `;

  db.query(sql, [
    grossSalary,
    totalDeduction,
    netSalary,
    month,
    employeeNumber,
    departmentCode
  ], (err, result) => {
    if (err) return res.status(500).json(err);
    res.json({ message: "Salary added" });
  });
};

// READ
exports.getSalaries = (req, res) => {
  db.query("SELECT * FROM Salary", (err, result) => {
    if (err) return res.status(500).json(err);
    res.json(result);
  });
};

// UPDATE
exports.updateSalary = (req, res) => {
  const { id } = req.params;
  const { netSalary } = req.body;

  const sql = "UPDATE Salary SET netSalary = ? WHERE salaryId = ?";
  db.query(sql, [netSalary, id], (err, result) => {
    if (err) return res.status(500).json(err);
    res.json({ message: "Salary updated" });
  });
};

// DELETE
exports.deleteSalary = (req, res) => {
  const { id } = req.params;

  db.query("DELETE FROM Salary WHERE salaryId = ?", [id], (err, result) => {
    if (err) return res.status(500).json(err);
    res.json({ message: "Salary deleted" });
  });
};


exports.getPayrollReport = (req, res) => {
  const sql = `
    SELECT 
      e.firstName,
      e.lastName,
      e.position,
      d.departmentName,
      s.netSalary
    FROM Salary s
    JOIN Employee e ON s.employeeNumber = e.employeeNumber
    JOIN Department d ON s.departmentCode = d.departmentCode
  `;

  db.query(sql, (err, result) => {
    if (err) return res.status(500).json(err);
    res.json(result);
  });
};

exports.getMonthlyReport = (req, res) => {
  const sql = `
    SELECT 
      e.firstName,
      e.lastName,
      e.position,
      d.departmentName,
      s.netSalary,
      s.month
    FROM Salary s
    JOIN Employee e ON s.employeeNumber = e.employeeNumber
    JOIN Department d ON s.departmentCode = d.departmentCode
    ORDER BY s.month DESC
  `;

  db.query(sql, (err, result) => {
    if (err) return res.status(500).json(err);
    res.json(result);
  });
};