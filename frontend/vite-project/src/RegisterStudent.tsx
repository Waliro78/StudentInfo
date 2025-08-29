import { useState, type FormEvent} from "react";
import "./styles.css";

const RegisterStudent = function(){
    const [firstName, setFirstName] = useState("");
    const [lastName, setLastName] = useState('');
    const [gender, setGender] = useState('');
    const [matricNum, setMatricNum] = useState <number |"">("");
    const [studentLevel, setStudentLevel] = useState<number>(100);
    const [studentImage, setStudentImage] = useState<File|string|ArrayBuffer |null>(null);
    const [error, setError] = useState("");
    const [message, setMessage] = useState(false);
    const [isLoading, setIsLoading] = useState(false);
    
    const handleSubmit = async function(e:FormEvent<HTMLFormElement>){
        e.preventDefault();
        const studentInfo ={firstName,lastName,gender,matricNum,studentLevel,studentImage};
        setIsLoading(true)
     
        try {
            const response = await fetch('http://127.0.0.1:5000/user/student',{
                method:'POST',
                headers:{'Content-Type':'application/json'},
                body:JSON.stringify(studentInfo)
            });
            console.log(response)
            const data = await response.json();
            console.log(data)
        
            if(data.matricNum === matricNum){
                setError("Duplicate Record Found")
            }
                setMessage(true);
                setFirstName("");
                setLastName("");
                setGender("");
                setMatricNum("");
                setStudentImage(null);

        } catch (error:any) {
            console.log("error:",error.message)
            // if(error.message.include(error.code === 11000)){
            //     setMessage(false)
            //     setError('Duplicate Record Found')

            // }
            // else{
            //     setError("Something Went Wrong")
            // }
        }finally{
            setIsLoading(false)
        }
      
      
    }
    const handleImage = function(e:React.ChangeEvent<HTMLInputElement>){
        const file = e.target.files![0];
        transforImage(file)
        console.log(file)
        console.log(studentImage)
    }
        const transforImage = function(file:File){
            const reader = new FileReader();
                if(file){
                reader.readAsDataURL(file);
                reader.onloadend = ()=>{
                setStudentImage(reader.result);
            }
        } 
    }
    const hideForm = function(){
        document.getElementById("formOne")!.classList.add('hidden')
    }
    
    return(
        <div className="form">
              <h2 className="headingOne">Student Registration Form </h2>

              {isLoading && <div className="processingComp"><h3>Posting Student Information ...</h3></div>}

              {error && <div className="errorComp">{error}</div>} 
             
              {message && <div className="messageComp"><h4>Student Admission Successful</h4></div>}
              
            
            <div id="formOne">
                <form onSubmit={handleSubmit} >
                <label>First Name : </label>
                <input type="text" 
                    value={firstName} 
                    onChange={ function(e){setFirstName(e.target.value)}}
                /><br/><br/>
                <label>Last Name : </label>
                <input type="text"
                value={lastName}
                onChange={function(e){setLastName(e.target.value)}}/><br/><br/>
                <label>Matric Number : </label>
                <input type="number"
                value={matricNum}
                onChange={function(e){setMatricNum(Number(e.target.value))}}/><br/><br/>
                <label>Gender : </label>
                <select value={gender}
                onChange={function(e){setGender(e.target.value)}} >
                    <option value={"SelectGender"}> Select gender</option>
                    <option value={"Male"}>Male</option >
                    <option value={"Female"}>Female</option>
                </select><br/><br/>
                <label>Student Level : </label>
                <select value={studentLevel}
                onChange={function(e){( setStudentLevel(Number(e.target.value)))}}> 
                    <option value={100}>100</option>
                    <option value={200}>200</option>
                    <option value={300}>300</option>
                    <option value={400}>400</option>
                    <option value={500}>500</option>
                </select><br/><br/>
                <label>Student Picture : </label>
                <input type="file" accept="image/" 
                onChange={handleImage} /><br/><br/>
                {studentImage ? <>
                <img src={studentImage} width={150} height={120} alt="studentImage" />
                </> :<p>Image preview will be displayed here</p>}<br/>
                <button type="submit" onClick={hideForm}>Submit Form</button>
            </form>
            </div>  
        </div> 
    ) 
}

export default RegisterStudent;