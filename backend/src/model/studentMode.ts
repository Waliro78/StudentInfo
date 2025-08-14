
import { Schema,model } from "mongoose";
import { IStudent } from "../../src/type/studentType";

const studentSchema = new Schema({
    firstName:{type:String,require:true},
    lastName:{type:String,require:true},
    matricNum:{type:String,require:true,index:true, unique:true},
    gender:{type:String,require:true},
    studentLevel:{type:Number,require:true},
    studentImage:{type:String,require:true}
});

const studentModel = model<IStudent>("student",studentSchema);
export default studentModel;