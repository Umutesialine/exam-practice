const mongoose = require('mongoose')

const departmentSchema = new mongoose.Schema({
    departmentCode:{
        type:String,
        required:true
    },
    departmentName:{
        type:String,
        required:true
    },
    gross_salary:{
        type:String,
        required:true
    }
  
 },
    {
        timestamps:true,
    }

);

module.exports = mongoose.model("department",departmentSchema);