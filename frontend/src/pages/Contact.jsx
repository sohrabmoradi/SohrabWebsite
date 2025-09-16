import React from "react";

const Contact = () => (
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
    <h1>Contact</h1>
    <p>Email: sohrab.blue4@gmail.com</p>
    <p>Phone: +1 (709) 986-7207</p>
  </div>
);

export default Contact;

