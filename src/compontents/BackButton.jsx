import 'bootstrap/dist/css/bootstrap.min.css';
import { useNavigate } from "react-router-dom";

function BackButton() {
  const navigate = useNavigate();

  return (
    <button onClick={() => navigate(-1)}>
       🔙Go Back
    </button>
  );
}

export default BackButton;
