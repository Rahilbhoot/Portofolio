import React from "react";
import './About.css';
import theme_pattern from "../../assets/theme_pattern.svg"
import rahil_img from "../../assets/rahilprofileimg.jpeg"
function About() {
    return (
        <div id="about" className="about">
            <div className="about-title">
                <h1>About me</h1>
                <img src={theme_pattern} alt="theme pattern" />
            </div>
            <div className="about-section">
                <div className="about-left">
                    <img src={rahil_img} alt="profile image" />
                </div>
                <div className="about-right">
                    <div className="about-para">
                        <p>As a Computer Science undergraduate, I’m deeply interested in web development and software engineering. I specialize in frontend technologies such as HTML, CSS, JavaScript, and React, while also exploring backend frameworks to broaden my expertise.</p>
                        <p>I love bringing ideas to life through code, experimenting with new tools, and continuously improving my skills to prepare for future opportunities in software development.</p>
                    </div>
                    <div className="about-skills">
                        <div className="about-skill">
                            <p>React</p>
                            <hr style={{ width: "70%" }} />
                        </div>
                        <div className="about-skill">
                            <p>Express.Js</p>
                            <hr style={{ width: "50%" }} />
                        </div>
                        <div className="about-skill">
                            <p>JavaScript</p>
                            <hr style={{ width: "80%" }} />
                        </div>
                        <div className="about-skill">
                            <p>Database</p>
                            <hr style={{ width: "30%" }} />
                        </div>
                    </div>
                </div>
            </div>
            <div className="about-achievements">
                <div className="about-achievement">
                    <h1>10+</h1>
                    <p>PROJECTS COMPLETED</p>
                </div>
                <hr />
                <div className="about-achievement">
                    <h1>15+</h1>
                    <p>PROGRAMMING STACKS WORKED ON</p>
                </div>
                <hr />
                <div className="about-achievement">
                    <h1>2</h1>
                    <p>INTERNSHIPS</p>
                </div>
            </div>
        </div>

    );
}

export default About;
