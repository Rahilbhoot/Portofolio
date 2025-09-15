import React from "react";
import './Hero.css';
import profile_img from "../../assets/rahilprofile.png"
import AnchorLink from "react-anchor-link-smooth-scroll";

function Hero() {
    return (
        <div id="home" className="hero">
            <img src={profile_img} alt="" />
            <h1><span>I'm Rahil Bhoot, </span>aspiring full-stack developer.</h1>
            <p>Computer Science student passionate about web development, learning React & Node.js to grow as a full-stack developer.</p>
            <div className="hero-action">
                <AnchorLink className='anchor-link' offset={50} href='#contact'><div className="hero-connect">Connect with me</div></AnchorLink>
                <a className="hero-linkedin" href="https://www.linkedin.com/in/rahilbhoot/" target="_blank">My LinkedIn</a>
            </div>
        </div >
    );
}

export default Hero;