
import 'bootstrap/dist/css/bootstrap.min.css';
import BackButton from './BackButton';
function Home() {
  return (
     <div style={{
      backgroundImage: "url('https://images.unsplash.com/photo-1534652045215-53c64b516257?w=600&auto=format&fit=crop&q=60&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxzZWFyY2h8OTh8fHNpbXBsZWJhY2tkcm91bmRpbWFnZXN8ZW58MHx8MHx8fDA%3D')",
      backgroundSize: "cover",
      backgroundRepeat: "no-repeat",
      backgroundPosition: "center",
      minHeight: "100vh",
      padding: "20px",
    }}>
      <h1  style={{width:'30%' ,color:'yellow',marginTop:'10%',marginLeft:'500px'}}>Home Dashboard</h1>
    <BackButton/>
    </div>
  );
}

export default Home;
