const express = require('express');
const cors = require('cors');
const db = require('./config/db');
const session = require('express-session');

const app = express();

app.use(cors());
app.use(express.json());

app.use(session({
    secret:'secret-key',
    resave:false,
    saveUninitialised: true
}));

app.get('/',(req, res) => {
    res.send('app is running');
})

// Routes
app.use('/api/employees', require('./routes/employeeRoutes'));
app.use('/api/departments', require('./routes/departmentRoutes'));
app.use('/api/salaries', require('./routes/salaryRoutes'));
app.use('/api/users', require('./routes/userRoutes'));

const PORT = process.env.PORT || 5000;

app.listen(PORT, () => {
  console.log(`Server running on port ${PORT}`);
});