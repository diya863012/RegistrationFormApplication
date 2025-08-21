import { useState } from "react";
import { useNavigate } from "react-router-dom";
import 'bootstrap/dist/css/bootstrap.min.css';
import axios from "axios";

function Login() {
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const navigate = useNavigate();

  async function login(event) {
    event.preventDefault();
    try {
      const res = await axios.post("http://localhost:8085/api/v1/employee/login", {
        email,
        password,
      });

      const message = res.data.message;

      if (message === "Email not exits") {
        alert("Email does not exist");
      } else if (message === "Login Success") {
        alert("Login successful");
        navigate("/register");
      } else {
        alert("Incorrect email or password");
      }
    } catch (err) {
      alert("Login failed: " + err.message);
    }
  }

  return (
     <div style={{
      backgroundImage: "url('https://images.unsplash.com/photo-1514806052094-33fd2075458b?w=600&auto=format&fit=crop&q=60&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxzZWFyY2h8ODB8fHNpbXBsZWJhY2tkcm91bmRpbWFnZXN8ZW58MHx8MHx8fDA%3D')",
      backgroundSize: "cover",
      backgroundRepeat: "no-repeat",
      backgroundPosition: "center",
      minHeight: "100vh",
      padding: "20px",
    }}>
    <div style={{width:'450px',padding:'10px',backgroundColor:'black', border:'2px solid white',borderRadius:'10px'}} className="container mt-4">
    <marquee><h2 style={{color:'white'}}>Login</h2></marquee> 
      <hr />
      <div className="row">
        <div className="col-sm-6">
          <form onSubmit={login}>
            <div className="form-group">
              <label style={{color:'white'}}>Email</label>
              <input style={{width:'215%'}}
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
              <input style={{width:'215%'}}
                type="password"
                className="form-control"
                placeholder="Enter Password"
                value={password}
                onChange={(e) => setPassword(e.target.value)}
                required
              />
            </div>

            <button  style={{color:'white', width:'215%'}}type="submit" className="btn btn-primary mt-4">
              Login
            </button>
          </form>
        </div>
      </div>
    </div>
    </div>
  );
}

export default Login;
