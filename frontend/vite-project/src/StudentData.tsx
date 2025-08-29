import { useEffect, useState,  } from "react";



type StudentType = {
      _id :string
      firstName:string,
      lastName :string,
      gender : string,
      matricNum :string,
      studentLevel :number,
      studentImage :string
    }[]

    let studentData;
const StudentData = function(){
    const [students, setStudents] = useState<StudentType | null>();
    const [isLoading, setIsLoading] = useState(true);
    const [error, setError] = useState<string>('')
    
      useEffect(()=>{
        const fetchStudent = async ()=>{
          try {
             const response = await fetch("http://127.0.0.1:5000/user/allstudents");
             if(!response.ok){
              throw Error ("Could not fetch data from database")
             }
            studentData = await response.json();
            console.log( studentData.data);
            setStudents(studentData.data)
            setIsLoading(false)
          } catch (error:any) {
            setError(error.message)
            setIsLoading(false)

          }
        }
        fetchStudent();
      },[])
    

    return(
     <>
     {isLoading && <div>Student Data is Loading...</div>}
     {error && <div>{error}</div>}
     <div>
     {/* when you use interface as type you MUST specify in the useState hook
     of the type it is in an array in other to map through it else you will receive an error  But 
     for alias type just specify it's an array in the type alias without specifying it in the 
     useState hook */}
      {students && students.map((student)=>{
        return(
          <div>
          <div >
            <div key={student._id}>
              First Name :{student.firstName}<br/>
              LastName : {student.lastName}<br/>
              Gender: {student.gender}<br/>
              Matric Number :{student.matricNum}<br/>
              Student Picture <br/>
              <img src = {student.studentImage} width="100" height="100" />
            </div><br/><br/>
            <hr></hr>

            </div>
            </div>)
      })}
     </div>
    </>
    )
}

export default StudentData