const express = require('express');
const express_session = require('express-session');
const connectDB = require('./config/db');
require('dotenv').config();
const port = process.env.PORT;
const app = express();
connectDB();

//import routes


app.use(express.json());
app.use(express_session({
    secret: process.env.SESSION_SECRET,
    resave: false,
    saveUninitialized: false
}));

const userRoutes = require('./routes/authRoutes');


//use routes
app.use('/api',userRoutes);


app.listen(port,()=>{
    console.log(`our app is running on http://localhost:${port}`);

})