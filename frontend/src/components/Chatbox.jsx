import React, { useState } from "react";

const LOCAL_BACKEND = "http://localhost:5000";
const BACKEND_URL =
  "https://mywebsite-backend-980616278291.northamerica-northeast1.run.app";
// const BACKEND_URL = LOCAL_BACKEND; // Uncomment for local testing

const Chatbox = () => {
  const [name, setName] = useState("");
  const [food, setFood] = useState("");
  const [response, setResponse] = useState("");
  const [users, setUsers] = useState([]);

  // Submit new user (shows "X likes Y" immediately)
  const handleSubmit = async (e) => {
    e.preventDefault();
    if (!name || !food) {
      setResponse("Please fill out both fields.");
      return;
    }

    try {
      console.log("Submitting:", { name, food });
      const res = await fetch(`${BACKEND_URL}/api/users`, {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ name, food }),
      });

      if (!res.ok) {
        console.error("Error status:", res.status, await res.text());
        setResponse("Error saving data.");
        return;
      }

      const data = await res.json();
      console.log("User added (server response):", data);

      // show immediate message using the input values (Option 2)
      setResponse(`${name} likes ${food}`);

      setName("");
      setFood("");
    } catch (err) {
      console.error(err);
      setResponse("Error saving data.");
    }
  };

  // Fetch all users (Show Existing Users)
  const handleShowUsers = async () => {
    try {
      console.log("Fetching existing users...");
      const res = await fetch(`${BACKEND_URL}/api/users`);
      if (!res.ok) {
        console.error("Error fetching users:", res.status, await res.text());
        setResponse("Error fetching users.");
        return;
      }
      const data = await res.json();
      console.log("Fetched users:", data);
      setUsers(Array.isArray(data) ? data : []);
    } catch (err) {
      console.error(err);
      setResponse("Error fetching users.");
    }
  };

  return (
    <div
      style={{
        width: "100%",
        maxWidth: "400px",
        padding: "2rem",
        borderRadius: "12px",
        boxShadow: "0 6px 18px rgba(0,0,0,0.15)",
        backgroundColor: "#fff",
        color: "#000",               // <-- ensure text is black (fixes invisible text)
        display: "flex",
        flexDirection: "column",
        gap: "1rem",
        boxSizing: "border-box",
      }}
    >
      <h2 style={{ textAlign: "center", margin: 0, color: "#007bff" }}>Chatbox</h2>

      <form
        onSubmit={handleSubmit}
        style={{ display: "flex", flexDirection: "column", gap: "0.75rem" }}
      >
        <input
          type="text"
          value={name}
          onChange={(e) => setName(e.target.value)}
          placeholder="Your Name"
          style={{
            padding: "0.5rem",
            borderRadius: "6px",
            border: "1px solid #ccc",
            color: "#000",
          }}
        />
        <input
          type="text"
          value={food}
          onChange={(e) => setFood(e.target.value)}
          placeholder="Favorite Food"
          style={{
            padding: "0.5rem",
            borderRadius: "6px",
            border: "1px solid #ccc",
            color: "#000",
          }}
        />
        <button
          type="submit"
          style={{
            padding: "0.5rem",
            borderRadius: "6px",
            border: "none",
            backgroundColor: "#007bff",
            color: "#fff",
            fontWeight: "bold",
            cursor: "pointer",
          }}
        >
          Submit
        </button>
      </form>

      {/* immediate submit response */}
      {response && (
        <p style={{ textAlign: "center", fontWeight: "bold", color: "#000" }}>
          {response}
        </p>
      )}

      <button
        onClick={handleShowUsers}
        style={{
          padding: "0.5rem",
          borderRadius: "6px",
          border: "none",
          backgroundColor: "#28a745",
          color: "#fff",
          fontWeight: "bold",
          cursor: "pointer",
        }}
      >
        Show Existing Users
      </button>

      {/* list of all users */}
      {users.length > 0 && (
        <ul style={{ listStyle: "none", padding: 0, margin: 0, color: "#000" }}>
          {users.map((u, idx) => (
            <li key={idx} style={{ padding: "0.25rem 0" }}>
              {u.name || "Unknown"} likes {u.food || "Unknown"}
            </li>
          ))}
        </ul>
      )}
    </div>
  );
};


export default Chatbox;
