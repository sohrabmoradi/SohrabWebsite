import React from "react";

function Resume() {
  return (
    <div
      style={{
        display: "flex",
        flexDirection: "column",
        alignItems: "center",
        padding: "20px",
        height: "100vh",
        backgroundColor: "#f5f5f5",
      }}
    >
      <h1 style={{ marginBottom: "20px" }}>📄 My Resume</h1>

      <object
        data="/SohrabResume"
        type="application/pdf"
        width="80%"
        height="90%"
      >
        <p>
          Your browser does not support PDFs.  
          <a href="/SohrabResume.pdf" target="_blank" rel="noopener noreferrer">
            Download my resume
          </a>
        </p>
      </object>
    </div>
  );
}

export default Resume;
