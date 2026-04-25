const mysql = require('mysql2');
require('dotenv').config();

const DBConnect = mysql.createConnection({
    host:process.env.HOST,
    user:process.env.USER,
    password:process.env.PASSWORD,
    database:process.env.DB_NAME
});

DBConnect.connect((err) => {
    if(err){
        console.log("error while connecting to db", err);
    }
    else{
        console.log("mysql db connected");
    }
});

module.exports = DBConnect;