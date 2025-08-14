import studentModel from "../model/studentMode";
import { AllStudentResponse, IStudent, StudentRepoType, StudentResponse } from "../type/studentType";

export const studentRep:StudentRepoType={
    admitStudent: async function (firstName: string, lastName: string, matricNum: string, gender: string, studentLevel: number, studentImage: string): Promise<StudentResponse> {
        try {
            const newStudent = await studentModel.create({ firstName, lastName, matricNum, gender, studentLevel, studentImage });
            return { message: "Welcome to our citadel of learning", data: newStudent };
        } catch (error: any) {
            return { message: error.message, data: null };

        }
    },
    studentDetails: async function (matricNum: string): Promise<StudentResponse> {
        try {
            const studentRecord = await studentModel.findOne({ matricNum });
            return { message: "Student Details", data: studentRecord };
        } catch (error: any) {
            return { message: error.message, data: null };
        }
    },
    allStudents: async function (): Promise<AllStudentResponse> {
        try {
            const allstudents = await studentModel.find();
            return { message: "List of all students", data: allstudents };
        } catch (error: any) {
            return { message: error.message, data: null };
        }
    },
    upDateStudent: async function (matricNum: string, update: IStudent): Promise<StudentResponse> {
        try {
            const updatedStudent = await studentModel.findOneAndUpdate({ matricNum }, { ...update });
            return { message: "Student Record Updated Successfull", data: updatedStudent };
        } catch (error: any) {
            return { message: error.massage, data: null };
        }
    },
    expellStudent: async function (matricNum: string): Promise<StudentResponse> {
        try {
            const expelledStudent =await studentModel.findOneAndDelete({matricNum});
            return{message:"You have been expelled from this school", data:expelledStudent}
        } catch (error:any) {
            return {message:error.message,data:null}
        }
    }
}