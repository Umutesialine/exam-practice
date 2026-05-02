const employee = require('../models/employee');

const insertEmployee = async(req,res) =>{

    try{
       const employeeCode = await employee.create(req.body);
       return res.status(201).json({message:"employee inserted",employeeCode});
    }
    catch(error){
return res.status(500).json({message: "internal server error",error});
    }
}

module.exports = insertEmployee;