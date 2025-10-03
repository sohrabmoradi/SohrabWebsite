import React from "react";

const About = () => (
  <div 
    style={{
      padding: "2rem",
      maxWidth: "800px",
      margin: 0,            // remove auto-centering
      textAlign: "left",    // align text left
      position: "absolute", // place it explicitly
      top: 0,               // move to top
      left: 0               // move to left
    }}
  >
    <h1>About Me</h1>
    <p>My name is Sohrab Moradi. Welcome to my website.</p>
    <a href="/SohrabResume.pdf" target="_blank" rel="noreferrer">
      Open / Download Resume
    </a>
  </div>
);

export default About;
