const salary = require('../models/salary');

const insertSalary = async(req,res) =>{

    try{
       const salaryCode = await salary.create(req.body);
       return res.status(201).json({message:"salary inserted",salaryCode});
    }
    catch(error){
return res.status(500).json({message: "internal server error",error});
    }
}


const selectSalary = async(req,res) =>{

    try{
       const salaryCode = await salary.find()
       .populate('employeeNumber');
       return res.status(201).json({message:"salary selected",salaryCode});
    }
    catch(error){
return res.status(500).json({message: "internal server error",error});
    }
}

const  deleteSalary = async(req,res) =>{

    try{
       const deleteCode = await salary.findByIdAndDelete(req.params.id);
    
       return res.status(201).json({message:"delete successfully "});
    }
    catch(error){
return res.status(500).json({message: "internal server error",error});
    }
}

const editSalary = async(req,res) =>{

    try{
       const editCode = await salary.findByIdAndUpdate(
        req.params.id,
        req.body,
        {new:true}
    )
       
       return res.status(201).json({message:"salary edited",editCode});
    }
    catch(error){
return res.status(500).json({message: "internal server error",error});
    }
}
module.exports = {insertSalary,selectSalary,deleteSalary,editSalary};