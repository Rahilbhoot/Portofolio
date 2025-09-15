import React from "react";
import './Footer.css';
import theme_pattern from "../../assets/theme_pattern.svg"
import user_icon from "../../assets/user_icon.svg"

function Footer() {
    return (
        <div className="footer">
            <div className="footer-top">
                <div className="footer-top-left">
                    <div className="footer-sign">
                        <h1>RahilBhoot</h1>
                        <img src={theme_pattern} alt="theme pattern" />
                    </div>
                    <p>I am a Computer Science student from India with a strong interest in web development and hands-on experience in projects using HTML, CSS, JavaScript and React.</p>
                </div>
                <div className="footer-top-right">
                    <div className="footer-email-input">
                        <img src={user_icon} alt="" />
                        <input type="email" placeholder="Enter Your email" />
                    </div>
                    <div className="footer-subscribe">Subscribe</div>
                </div>
            </div>
            <hr />
            <div className="footer-bottom">
                <p className="footer-bottom-left">© 2025 Rahil Bhoot. All rights reserved.</p>
                <div className="footer-bottom-right">
                    <p>Home</p>
                    <p>About</p>
                    <p>Connect with me</p>
                </div>
            </div>
        </div>
    );
}

export default Footer;