const express = require('express');
const express_session = require('express-session');
const connectDB = require('./config/db');
require('dotenv').config();
const cors = require('cors');
const port = process.env.PORT;
const app = express();
connectDB();




app.use(express.json());
app.use(cors());
app.use(express_session({
    secret: process.env.SESSION_SECRET,
    resave: false,
    saveUninitialized: false
}));
//import routes
const userRoutes = require('./routes/authRoutes');
const departmentRoutes = require('./routes/departmentRoutes');
const employeeRoutes = require('./routes/employeeRoutes');
const salaryRoutes = require('./routes/salaryRoutes');


//use routes
app.use('/api/auth',userRoutes);
app.use('/api/department',departmentRoutes);
app.use('/api/employee',employeeRoutes);
app.use('/api/salary',salaryRoutes);


app.listen(port,()=>{
    console.log(`our app is running on http://localhost:${port}`);

})