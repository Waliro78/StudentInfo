
import express from "express"
import { admitStudentController, allStudentsController, expellStudentController, studentDetailsController, updateStudentController } from "../controller/studentController";
import multer from "multer";


const storage = multer.diskStorage({
    destination: function(req,file,cb){
        cb(null,'./uploads');
    },
    filename:function(req,file,cb){
        cb(null, file.originalname)
    }
})

const upload = multer({storage:storage});


const route = express.Router();

//Admit a student
route.post("/student", upload.single("studentImage"), admitStudentController);

//get a student details 
route.get("/studentDetails/:matricNum",studentDetailsController);

//update a student record 
route.put("/updatestudent/:matricNum",updateStudentController);

//expell a student
route.delete("/expellstudent/:matricNum",expellStudentController);

//all student 
route.get("/allstudents",allStudentsController)

export default route;