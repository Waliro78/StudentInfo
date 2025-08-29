import e from "express";
import { IStudent, StudentRepoType } from "../type/studentType";
import studentModel from "../model/studentMode";

export const admitStudentService = async function(firstName: string, lastName: string, matricNum: 
                    number, gender: string, studentLevel: number, 
                    studentImage: string, respository: StudentRepoType){
        try {
            const admittedStudent = await respository.admitStudent(firstName,lastName,matricNum,
            gender,studentLevel,studentImage);
            return admittedStudent;
        }catch (error:any) {
            return {message:error.message} 
        }
}

export const getStudentDetailService = async function(matricNum:number,repository:StudentRepoType){
    try {
       const studentDetails = await repository.studentDetails(matricNum);
       return studentDetails;

    } catch (error:any) {
        return error.massage;       
    }
}

export const allStudentService = async function(repository:StudentRepoType){
    try {
       const allStudent = repository.allStudents();
       return allStudent;
    } catch (error:any) {
        return error.message;
    }
}

export const updateStudentService = async function(matricNum:number,update:IStudent,repository:StudentRepoType){

try {
        const updatedStudent = await repository.upDateStudent(matricNum,{...update});
        return updatedStudent;
    } catch (error:any) {
        return error.message
    }
}

export const expellStudentService = async function(matricNum:number,respository:StudentRepoType){
    try {
       const expelledStudent = await respository.expellStudent(matricNum);
       return expelledStudent
    } catch (error:any) {
        return error.message
    }
}
