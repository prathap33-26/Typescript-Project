import Navbar from "./Navbar";
import Footer from "./Footer";
import { Link } from "react-router-dom";
import "../Styles/Home.css";
function Home(){
    return(
        <>
        <Navbar/>
        <div className="welcome">
        <h1>Welcome to PL Technologies</h1>
        <p>We help startups and businesses grow digitally with modern technology.</p>
        <Link to="/Services"><button className="explorebtn">Explore Sevices</button></Link>
        </div>
        <div className="About">
            <h2>About Company</h2>
            <p>PL Technologies is a growing IT service company that provides web development, mobile apps, and digital solutions.
Our goal is to help businesses build a strong online presence.</p>
        </div>
        <div className="why-choose">
            <h2>Why Choose Us</h2>
            <ul>
                <li>Experienced Developer</li>
                <li>Fast & Reliable Delivery</li>
                <li>Affordable Pricing</li>
                <li>24/7 Support</li>
            </ul>
        </div>
        <Footer/>
        </>
    )

}
export default Home;