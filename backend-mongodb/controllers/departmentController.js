const department = require('../models/department');

const insertDepartment = async(req,res) =>{

    try{
       const departmentCode = await department.create(req.body);
       return res.status(201).json({message:"department inserted",departmentCode});
    }
    catch(error){
return res.status(500).json({message: "internal server error",error});
    }
}

module.exports = insertDepartment;