const mongoose = require('mongoose');

const salarySchema = new mongoose.Schema({
    GlossSalary:{
        type:String,
        required:true
    },
    employeeNumber:{
        type: mongoose.Schema.Types.ObjectId,
        ref:"employees",
        required: true
    },
     TotalDeduction:{
        type:String,
        required:true
    },
      NetSalary:{
        type:String,
        required:true
    },
       month:{
        type:String,
        required:true
    }
},
    {
        timestamps:true
    })

    const employee = mongoose.model("salary",salarySchema);

    module.exports = employee;

