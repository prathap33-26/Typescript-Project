import Navbar from "./Navbar";
import Footer from "./Footer";
import "../Styles/Contact.css";
function Contact(){
    return(
        <>
        <Navbar/>
        <div className="contactus">
            <h1>Contact Us</h1>
            <p>Have a project idea? We’d love to hear from you!</p>
            <p><b>Address:</b></p>
            <p>PL Technologies<br/>Hyderabad, India</p>
            <p><b>Email:</b>PLTechnologies@gmail.com</p>
            <p><b>Phone:</b>9876543210</p>
        </div>
        <div className="contact-form">
            <form>
                <h2>Contact Form</h2>
                <input type="text" placeholder="Name"/>
                <input type="email" placeholder="Email"/>
                <input type="text" placeholder="Phone number"/>
                <textarea placeholder="Message"/>
                <button id="contact-btn">Sumbit</button>
            </form>
        </div>
        <Footer/>
        </>
    )
}
export default Contact;