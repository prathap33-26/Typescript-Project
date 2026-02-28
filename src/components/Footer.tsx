import footerlogo from "../Images/PLlogo.png";
import "../Styles/Footer.css";
function Footer(){
    return(
        <>
        <div className="footer">
            <img src={footerlogo} alt="footerlogo" id="footerlogo"/>
            <div className="footer-services">
                <h3>Services</h3>
                <ul>
                    <li>Web Devlopment</li>
                    <li>Mobile App Development</li>
                    <li>UI/UX Design</li>
                    <li>Digital Marketing</li>
                </ul>
            </div>
            <div className="social-links">
                <h3>Follow Us</h3>
                <ul>
                    <li>Instagram</li>
                    <li>Youtube</li>
                    <li>Linkedin</li>
                    <li>Twitter</li>
                </ul>
            </div><hr/>
            <div className="copyright">
                <p>© 2026 PL Technologies. All Rights Reserved.</p>
            </div>
        </div>
        </>
    )
}
export default Footer;