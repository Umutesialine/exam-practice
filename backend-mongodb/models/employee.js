const mongoose = require('mongoose');

const employeeSchema = new mongoose.Schema({
    employeeNumber:{
        type:String,
        required:true
    },
    department:{
        type: mongoose.Schema.Types.ObjectId,
        ref:'departments',
        required:true
    },
     FirstName:{
        type:String,
        required:true
    },
      LastName:{
        type:String,
        required:true
    },
       Position:{
        type:String,
        required:true
    },
        Address:{
        type:String,
        required:true
    },
        Telephone:{
        type:String,
        required:true
    },
        Gender:{
        type:String,
        enum: ['male','female'],
        required:true
    },
hiredDate:{
        type:String,
        required:true
    }
},
    {
        timestamps:true
    })

    const employee = mongoose.model("employees",employeeSchema);

    module.exports = employee;

