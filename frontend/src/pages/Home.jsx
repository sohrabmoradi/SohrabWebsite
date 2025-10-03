import React from "react";
import Chatbox from "../components/Chatbox";
import { Linkedin, Github } from "lucide-react";

function Home() {
  return (
    <div style={{ position: "relative", width: "100vw", overflowX: "hidden" }}>
      {/* Background image */}
      <div
        style={{
          backgroundImage: "url('/photo_2025-09-26_10-19-02.jpg')",
          backgroundSize: "contain",
          backgroundPosition: "center top",
          backgroundRepeat: "no-repeat",
          backgroundAttachment: "scroll",
          position: "absolute",
          top: 0,
          left: 0,
          right: 0,
          height: "80vh",
          zIndex: 0,
        }}
      />

      {/* Dark overlay */}
      <div
        style={{
          backgroundColor: "rgba(0, 0, 0, 0.5)",
          position: "absolute",
          top: 0,
          left: 0,
          right: 0,
          bottom: 0,
          zIndex: 1,
        }}
      />

      <div
        style={{
          position: "relative",
          zIndex: 2,
          color: "#fff",
          paddingTop: "60px", // below navbar
        }}
      >
        {/* Intro Section (Home) */}
        <section
          id="home"
          style={{
            minHeight: "100vh",
            display: "flex",
            flexDirection: "column",
            alignItems: "flex-start",
            justifyContent: "center",
            padding: "2rem",
          }}
        >
          <h1 style={{ fontSize: "2rem", marginBottom: "1rem" }}>
            👋 Hi, I’m Sohrab Moradi
          </h1>
          <h2 style={{ fontSize: "2rem", marginBottom: "2rem" }}>
            Engineer • Developer • Problem Solver
          </h2>
          <p style={{ fontSize: "1.2rem", lineHeight: "1.6" }}>
            Welcome to my personal website!
          </p>

          {/* Chatbox Section (centered) */}
          <div
            style={{
              maxWidth: "700px",
              width: "100%",
              display: "flex",
              flexDirection: "column",
              alignItems: "center",
              textAlign: "center",
              marginTop: "2rem",
            }}
          >
            <p
              style={{
                fontSize: "1.1rem",
                lineHeight: "1.6",
                marginBottom: "1rem",
              }}
            >
              As a fun activity, try out the <strong>Chatbox</strong> below.  
              Enter your name and your favorite food 🍕🥗🍔 — then you’ll see
              your entry along with other visitors’ choices. It’s a
              lighthearted way to connect and share a bit about yourself!
            </p>
            <Chatbox />
          </div>
        </section>

        {/* About Section */}
        <section
          id="about"
          style={{
            padding: "2rem",
            backgroundColor: "rgba(255,255,255,0.9)",
            color: "#000",
            marginBottom: 0,
          }}
        >
          <h2>About Me</h2>
          <p>
            I am <strong>Sohrab Moradi</strong>, an engineer and developer with a strong
    background in <strong>process optimization, petroleum engineering, and
    safety & risk analysis</strong>. With over nine years of professional
    experience, I have worked on projects where I focused on improving
    performance, reliability, and safety.
          </p>
          <p>
    Alongside my engineering career, I am deeply passionate about technology and
    software development. I design and build modern web applications using
    <strong> React, Node.js, REST APIs, Docker, and Google Cloud</strong>. I
    enjoy combining my problem-solving mindset with programming skills to
    deliver practical and impactful solutions.
  </p>
  <p>
    My toolkit also includes <strong>Python, MATLAB, HYSYS, and Tableau</strong>,
    which I use for data analysis, process simulation, and visualization. This
    blend of engineering and software expertise allows me to bridge the gap
    between <strong>technical operations and digital innovation</strong>.
  </p>
        </section>

        {/* Skills Section */}
        <section
          id="skills"
          style={{
            padding: "3rem 2rem",
            backgroundColor: "#f8f9fa",
            color: "#000",
            textAlign: "center",
            marginBottom: 0,
          }}
        >
          <h2 style={{ marginBottom: "2rem", fontSize: "2rem" }}>Skills</h2>

          {/* Skills Grid */}
          <div
            style={{
              display: "grid",
              gridTemplateColumns: "repeat(auto-fit, minmax(250px, 1fr))",
              gap: "1.5rem",
              maxWidth: "1000px",
              margin: "0 auto",
            }}
          >
            {/* Web Development */}
            <div
              style={{
                backgroundColor: "#fff",
                borderRadius: "12px",
                boxShadow: "0 4px 10px rgba(0,0,0,0.1)",
                padding: "1.5rem",
                transition: "transform 0.2s",
              }}
              onMouseOver={(e) =>
                (e.currentTarget.style.transform = "scale(1.05)")
              }
              onMouseOut={(e) =>
                (e.currentTarget.style.transform = "scale(1)")
              }
            >
              <h3 style={{ marginBottom: "1rem" }}>💻 Web Development</h3>
              <div
                style={{
                  display: "flex",
                  flexWrap: "wrap",
                  gap: "0.5rem",
                  justifyContent: "center",
                }}
              >
                {[
                  "React",
                  "JavaScript",
                  "HTML",
                  "CSS",
                  "Node.js",
                  "REST APIs",
                  "Git",
                  "Docker",
                  "Google Cloud",
                ].map((skill) => (
                  <span
                    key={skill}
                    style={{
                      backgroundColor: "#007bff",
                      color: "#fff",
                      padding: "0.3rem 0.8rem",
                      borderRadius: "20px",
                      fontSize: "0.9rem",
                    }}
                  >
                    {skill}
                  </span>
                ))}
              </div>
            </div>

            {/* Engineering */}
            <div
              style={{
                backgroundColor: "#fff",
                borderRadius: "12px",
                boxShadow: "0 4px 10px rgba(0,0,0,0.1)",
                padding: "1.5rem",
                transition: "transform 0.2s",
              }}
              onMouseOver={(e) =>
                (e.currentTarget.style.transform = "scale(1.05)")
              }
              onMouseOut={(e) =>
                (e.currentTarget.style.transform = "scale(1)")
              }
            >
              <h3 style={{ marginBottom: "1rem" }}>⚙️ Engineering & Process</h3>
              <div
                style={{
                  display: "flex",
                  flexWrap: "wrap",
                  gap: "0.5rem",
                  justifyContent: "center",
                }}
              >
                {[
                  "Process Optimization",
                  "Process Simulation (HYSYS)",
                  "PFDs & P&IDs",
                  "Reliability Engineering",
                  "Performance Monitoring",
                  "Safety & Risk (HAZOP)",
                ].map((skill) => (
                  <span
                    key={skill}
                    style={{
                      backgroundColor: "#28a745",
                      color: "#fff",
                      padding: "0.3rem 0.8rem",
                      borderRadius: "20px",
                      fontSize: "0.9rem",
                    }}
                  >
                    {skill}
                  </span>
                ))}
              </div>
            </div>

            {/* Tools */}
            <div
              style={{
                backgroundColor: "#fff",
                borderRadius: "12px",
                boxShadow: "0 4px 10px rgba(0,0,0,0.1)",
                padding: "1.5rem",
                transition: "transform 0.2s",
              }}
              onMouseOver={(e) =>
                (e.currentTarget.style.transform = "scale(1.05)")
              }
              onMouseOut={(e) =>
                (e.currentTarget.style.transform = "scale(1)")
              }
            >
              <h3 style={{ marginBottom: "1rem" }}>🛠️ Tools & Software</h3>
              <div
                style={{
                  display: "flex",
                  flexWrap: "wrap",
                  gap: "0.5rem",
                  justifyContent: "center",
                }}
              >
                {[
                  "HYSYS",
                  "MATLAB",
                  "Python",
                  "Excel",
                  "AutoCAD",
                  "PHAST",
                  "SAFETI",
                  "Tableau",
                  "Power BI",
                  "SAP",
                ].map((tool) => (
                  <span
                    key={tool}
                    style={{
                      backgroundColor: "#6c757d",
                      color: "#fff",
                      padding: "0.3rem 0.8rem",
                      borderRadius: "20px",
                      fontSize: "0.9rem",
                      marginBottom: 0,
                    }}
                  >
                    {tool}
                  </span>
                ))}
              </div>
            </div>
          </div>
        </section>

        {/* Contact Section */}
        <section
          id="contact"
          style={{
            padding: "2rem 1rem",
            textAlign: "center",
            backgroundColor: "#007bff",
            color: "#000",
            marginTop: 0,
            marginBottom: 0,
          }}
        >
          <h2>Contact Me</h2>
          <p>Email: sohrab.blue4@gmail.com</p>

          {/* Social Icons */}
          <div
            style={{
              marginTop: "1rem",
              display: "flex",
              justifyContent: "center",
              gap: "1.5rem",
            }}
          >
            <a
              href="https://www.linkedin.com/in/sohrabmk/"
              target="_blank"
              rel="noreferrer"
              style={{ color: "#000" }}
            >
              <Linkedin size={32} />
            </a>
            <a
              href="https://github.com/sohrabmoradi"
              target="_blank"
              rel="noreferrer"
              style={{ color: "#000" }}
            >
              <Github size={32} />
            </a>
          </div>
        </section>

        {/* Footer */}
        <footer
          style={{
            padding: "1rem",
            textAlign: "center",
            backgroundColor: "#007bff",
            color: "#fff",
          }}
        >
          © 2025 Sohrab Moradi Kashkouli
        </footer>
      </div>
    </div>
  );
}

export default Home;
