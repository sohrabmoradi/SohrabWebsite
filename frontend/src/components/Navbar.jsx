import React from "react";

const Navbar = () => {
  const scrollToSection = (id) => {
    const element = document.getElementById(id);
    if (element) {
      element.scrollIntoView({ behavior: "smooth" });
    }
  };

  return (
    <nav
      style={{
        position: "fixed",
        top: 0,
        left: 0,
        width: "100%",
        height: "60px",
        display: "flex",
        alignItems: "center",
        padding: "0 2rem",
        backgroundColor: "#007bff",
        color: "#fff",
        gap: "1rem",
        boxSizing: "border-box",
        zIndex: 1000,
      }}
    >
      <button
        onClick={() => scrollToSection("home")}
        style={{ color: "#fff", textDecoration: "none", background: "none", border: "none", cursor: "pointer" }}
      >
        Home
      </button>
      <button
        onClick={() => scrollToSection("about")}
        style={{ color: "#fff", textDecoration: "none", background: "none", border: "none", cursor: "pointer" }}
      >
        About
      </button>
      <button
        onClick={() => scrollToSection("contact")}
        style={{ color: "#fff", textDecoration: "none", background: "none", border: "none", cursor: "pointer" }}
      >
        Contact
      </button>
      <a href="/SohrabResume.pdf" target="_blank" rel="noreferrer" style={{ color: "#fff", textDecoration: "none" }}>
        Resume
      </a>
    </nav>
  );
};

export default Navbar;
