

import { Request,Response } from "express";
import { admitStudentService, allStudentService, expellStudentService, getStudentDetailService, updateStudentService } from "../../src/service/studentService";
import { studentRep } from "../../src/repository/studentRep";
const repo = studentRep;



export const admitStudentController = async  function(req:Request,res:Response){
    let {firstName,lastName,matricNum,studentLevel,gender,studentImage} = req.body;
    studentImage = req.file?.path;
    console.log(req.file);

    try {
        const newAdmittedStudent = await admitStudentService(firstName,lastName,matricNum,gender,studentLevel,studentImage,repo);
        res.status(200).json({newAdmittedStudent,requestType:req.method,url:`http://localhost:5000${req.url}`})

    } catch (error:any) {
        res.status(400).json(error.message)
    }
}

export const studentDetailsController = async function(req:Request,res:Response) {
    const {matricNum} = req.params;
    //console.log(matricNum);
    try {
       const studentDetails = await getStudentDetailService(matricNum,repo);
       //console.log(studentDetails);
       res.status(200).json({studentDetails})
    } catch (error:any) {
        res.status(400).json(error.message)
    }  
}

export const updateStudentController = async function(req:Request,res:Response){
    const {matricNum} = req.params;

    try {
        const updatedStudent = await updateStudentService(matricNum,{...req.body},repo);
        res.status(200).json(updatedStudent)
    } catch (error:any) {
        res.status(404).json(error.massage);
    }
}

export const expellStudentController = async function(req:Request,res:Response){
    const {matricNum} = req.params;
    try {
         const expelledStudent = await expellStudentService(matricNum,repo);
         console.log(expelledStudent)
        res.status(200).json(expelledStudent)
    } catch (error:any) {
        res.status(404).json(error.message)
    }
}

export const allStudentsController = async function(req:Request, res:Response){
    try {
        const allStudents = await allStudentService(repo);
        res.status(200).json(allStudents);
    } catch (error:any) {
        res.status(404).json(error.message);
    }
}