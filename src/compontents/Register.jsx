import { useState } from "react";
import { useNavigate } from "react-router-dom";
import 'bootstrap/dist/css/bootstrap.min.css';
import axios from "axios";
import BackButton from "./BackButton";

function Register() {
  const [employeename, setEmployeename] = useState("");
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const navigate = useNavigate();

  async function save(event) {
    event.preventDefault();
    try {
      const response = await axios.post("http://localhost:8085/api/v1/employee/save", {
        employeename,
        email,
        password,
      });

      alert("Employee Registration Successfully");
      navigate("/home"); 
    } catch (err) {
      alert("Error registering employee: " + err.message);
    }
  }

  return (
      <div style={{
      backgroundImage: "url('https://images.unsplash.com/photo-1506003449823-40335755dfed?w=600&auto=format&fit=crop&q=60&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxzZWFyY2h8Mzg0fHxsb2dpbnxlbnwwfHwwfHx8MA%3D%3D')",
      backgroundSize: "cover",
      backgroundRepeat: "no-repeat",
      backgroundPosition: "center",
      minHeight: "100vh",
      padding: "20px",
    }}>
    <div  style={{width:'600px'}}className="container mt-4">
      <div  style={{backgroundColor:'black' ,border:'3px solid white',borderRadius:
        '10px', boxShadow:'10px 0 5px 0 green',marginTop:'30%'}}className="card p-4">
       <marquee><h1 style={{color:'lightgreen'}}>Employee Registration 🆗</h1></marquee>
        <form onSubmit={save}>
          <div className="form-group">
            <label style={{color:'white'}}>Employee Name</label>
            <input 
              type="text"
              className="form-control"
              placeholder="Enter Name"
              value={employeename}
              onChange={(e) => setEmployeename(e.target.value)}
              required
            />
          </div>

          <div className="form-group mt-3">
            <label  style={{color:'white'}}>Email</label>
            <input
              type="email"
              className="form-control"
              placeholder="Enter Email"
              value={email}
              onChange={(e) => setEmail(e.target.value)}
              required
            />
          </div>

          <div className="form-group mt-3">
            <label style={{color:'white'}}>Password</label>
            <input
              type="password"
              className="form-control"
              placeholder="Enter Password"
              value={password}
              onChange={(e) => setPassword(e.target.value)}
              required
            />
          </div>

        <button  style={{margin:'5px'}}type="goback"  className="btn btn-primary mt-4">
             <BackButton/>
          </button> 
          <button style={{margin:'5px'}} type="submit" className="btn btn-primary mt-4">
            Register  
          </button>
          
        
        </form>
      </div>
    </div>
    </div>
  );
}

export default Register;
