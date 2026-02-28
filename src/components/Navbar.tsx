import logo from "../Images/PLlogo.png";
import { Link } from "react-router-dom";
import "../Styles/Navbar.css";
function Navbar(){
    return(
        <nav>
            <Link to="/Home"><img id="logo" src={logo}/></Link>
            <Link to="/Home">Home</Link>
            <Link to="/Services">Services</Link>
            <Link to="/Contact">Contact Us</Link>
        </nav>
    )
}
export default Navbar;