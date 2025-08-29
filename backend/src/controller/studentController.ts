

import { Request,Response } from "express";
import { admitStudentService, allStudentService, expellStudentService, getStudentDetailService, updateStudentService } from "../../src/service/studentService";
import { studentRep } from "../../src/repository/studentRep";
import cloudinary from "../../utililty/cloudinary";
import studentModel from "../model/studentMode";
import mongoose from "mongoose";


const repo = studentRep;

let upLoadRes;

    export const admitStudentController = async  function(req:Request,res:Response){
       
        let {firstName,lastName,matricNum,studentLevel,gender,studentImage} = req.body;

        if(studentImage){
            upLoadRes= await cloudinary.uploader.upload(studentImage,{
                upload_preset:"studentPics"
            })
            if(upLoadRes){
                try {
                    const admittedStudent = await admitStudentService(firstName,lastName,matricNum,
                    gender,studentLevel,studentImage,repo);
                    res.status(200).json(admittedStudent)
                } catch (error:any) {
                        res.status(500).json(error.message)
                    }
                } 
            }     
        }
    
 export const studentDetailsController = async function(req:Request,res:Response) {
    const matricNum = Number(req.params.matricNum);    
    //console.log(matricNum);
    try {
            const studentDetails = await getStudentDetailService(matricNum,repo);
            //console.log(studentDetails);
             res.status(200).json({studentDetails})
    } catch (error:any) {
        console.log(error.message)
        res.status(400).json(error.message)
    }  
}

export const updateStudentController = async function(req:Request,res:Response){
    let matricNum = Number(req.params.matricNum);
    //const {matricNum} = req.params;

    try {
        const updatedStudent = await updateStudentService(matricNum,{...req.body},repo);
        res.status(200).json(updatedStudent)
    } catch (error:any) {
        console.log(error.message)
        res.status(404).json(error.massage);
    }
}

export const expellStudentController = async function(req:Request,res:Response){

    let matricNum = Number(req.params.matricNum);
   // matricNum = Number(matricNum)
    try {
         const expelledStudent = await expellStudentService(matricNum,repo);
         console.log(expelledStudent)
        res.status(200).json(expelledStudent)
    } catch (error:any) {
        console.log(error.message)
        res.status(404).json(error.message)
    }
}

export const allStudentsController = async function(req:Request, res:Response){
    try {
        const allStudents = await allStudentService(repo);
        res.status(200).json(allStudents);
    } catch (error:any) {
        console.log(error.message)
        res.status(404).json(error.message);
    }
}