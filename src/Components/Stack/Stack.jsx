import React from "react";
import './Stack.css';
import theme_pattern from "../../assets/theme_pattern.svg"
import Services_Data from "../../assets/services_data";

function Stack() {
    return (
        <div id="stack" className="stacks">
            <div className="stacks-title">
                <h1>My Stack</h1>
                <img src={theme_pattern} alt="" />
            </div>
            <div className="stacks-container">
                {Services_Data.map((service, index) => {
                    return <div key={index} className="stack-format">
                        <h3>{service.s_no}</h3>
                        <h2>{service.s_name}</h2>
                        <p>{service.s_desc}</p>
                    </div>
                })}
            </div>
        </div>
    );
}

export default Stack;