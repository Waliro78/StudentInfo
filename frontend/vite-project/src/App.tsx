import { useEffect, useState } from 'react'
import reactLogo from './assets/react.svg'
import viteLogo from '/vite.svg'
import './App.css'

type StudentType = {
  firstName:string,
  lastName :string,
  gender : string,
  matricNum :string,
  studentLevel :number,
  studentImage :string
}[]
function App() {
  const [students, setStudents] = useState<StudentType | null>();

  useEffect(()=>{
    const fetchStudent = async ()=>{
      const response = await fetch("http://127.0.0.1:5000/user/allstudents");
      const studentData = await response.json();
      console.log(studentData.data);
      setStudents(studentData.data)
    }
    fetchStudent();
  },[])

  return (
    <>
     <div>
     {/* when you use interface as type you MUST specify in the useState hook
     of the type it is in an array in other to map through it else you will receive an error  But 
     for alias type just specify it's an array in the type alias without specifying it in the 
     useState hook */}
      {students && students.map((student)=>{
        return(
          <div key={student.matricNum}>
            <div>
              First Name :{student.firstName}<br/>
              LastName : {student.lastName}<br/>
              Gender: {student.gender}<br/>
              Matric Number :{student.matricNum}<br/>
              Student Picture <br/>
              <img src = {student.studentImage} width="100" height="100" />
            </div><br/>
            </div>
        )
      })}
     </div>
    </>
  )
}

export default App
