

export interface IStudent{
    firstName:string,
    lastName:string,
    matricNum:string,
    gender:string,
    studentLevel:number,
    studentImage:string
}

export interface StudentResponse{
    message:string,
    data:IStudent | null
}
export interface AllStudentResponse{
    message:string,
    data:IStudent[] | null
}

type AdmitStudent=(firstName:string,lastName:string,matricNum:string,
    gender:string,studentLevel:number,studentImage:string
)=>Promise<StudentResponse>;

type StudentDetails = (matricNum:string)=>Promise<StudentResponse>;

type AllStudents=()=>Promise<AllStudentResponse>;

type UpdateStudent=(matricNum:string,update:IStudent)=>Promise<StudentResponse>;

type ExpellStudent=(matricNum:string)=>Promise<StudentResponse>


export type StudentRepoType={
    admitStudent:AdmitStudent;
    studentDetails:StudentDetails;
    allStudents:AllStudents;
    upDateStudent:UpdateStudent;
    expellStudent:ExpellStudent

}

