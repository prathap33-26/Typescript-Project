import Footer from "./Footer";
import Navbar from "./Navbar";
import "../Styles/Services.css";
import web from "../Images/welcomephoto.jpg";
import mobile from "../Images/mobiledev.jpg";
import uiux from "../Images/uiux.jpg";
import marketing from "../Images/marketing.jpg";
function Services(){
    return(
        <>
        <Navbar/>
        <div className="services">
            <div className="servicehead">
                <h1>Our Services</h1>
                <p>We provide high-quality digital services for businesses of all sizes.</p>
            </div>
            <div className="service1">
                <img src={web} id="web"/>
                <h2>Web Development:</h2>
                <p>We create responsive and modern websites using latest technologies.</p>
                <h4>Include:</h4>
                <ul>
                    <li>Business Websites</li>
                    <li>E-commerce websites</li>
                    <li>Portfolio websites</li>
                </ul>
            </div>
            <div className="service2">
                <img src={mobile} id="mobile"/>
                <h2>Mobile App Development</h2>
                <p>We develop Android and iOS apps for your business needs.</p>
                <h4>Include:</h4>
                <ul>
                    <li>Business apps</li>
                    <li>Educational apps</li>
                    <li>Startup apps</li>
                </ul>
            </div>
            <div className="sevice3">
                <img src={uiux} id="uiux"/>
                <h2>UI/UX Design</h2>
                <p>We design beautiful and user-friendly interfaces.</p>
                <h4>Includes:</h4>
                <ul>
                    <li>Website design</li>
                    <li>Mobile app design</li>
                    <li>Prototyping</li>
                </ul>
            </div>
            <div className="service2">
                <img src={marketing} id="marketing"/>
                <h2>Digital Marketing</h2>
                <p>We help your business grow online with SEO and social media marketing.</p>
            </div>
        </div>
        <Footer/>
        </>
    )
}
export default Services