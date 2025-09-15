import React from "react";
import './Projects.css';
import theme_pattern from "../../assets/theme_pattern.svg";
import mywork_data from "../../assets/mywork_data";
import arrow_icon from "../../assets/arrow_icon.svg";

function Projects() {
    return (
        <div id="project" className="myproject">
            <div className="myproject-title">
                <h1>My Projects</h1>
                <img src={theme_pattern} alt="" />
            </div>
            <div className="myproject-container">
                {mywork_data.map((work, index) => {
                    return <a href={work.w_link} target="_blank"><img key={index} src={work.w_img} alt="" /></a>
                })}
            </div>
            <div className="mywork-showmore">
                <a href="https://github.com/Rahilbhoot" target="_blank"><p>Show More</p></a>
                <img src={arrow_icon} alt="" />
            </div>
        </div>
    );
}

export default Projects;