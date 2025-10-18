import React, { useEffect, useState } from "react";

function App() {
  const [message, setMessage] = useState("Loading...");
  const [error, setError] = useState("");
  const [retryCount, setRetryCount] = useState(0);

  const fetchData = async (retry = 0) => {
    try {
      const response = await fetch("http://backend:5000/api");
      if (!response.ok) {
        throw new Error(`HTTP error! status: ${response.status}`);
      }
      const data = await response.json();
      setMessage(data.message);
      setError("");
      setRetryCount(0);
    } catch (err) {
      console.error("Error:", err);
      if (retry < 5) {
        setRetryCount(retry + 1);
        setMessage(`Retrying... (${retry + 1}/5)`);
        setTimeout(() => fetchData(retry + 1), 2000);
      } else {
        setError("Failed to connect to backend after multiple attempts");
        setMessage("");
      }
    }
  };

  useEffect(() => {
    fetchData();
  }, []);

  return (
    <div style={{ textAlign: "center", marginTop: "50px" }}>
      <h1>Frontend + Backend with Docker Compose</h1>
      {error && <p style={{ color: "red" }}>{error}</p>}
      <h2>{message}</h2>
      {retryCount > 0 && (
        <p style={{ color: "orange" }}>
          Attempting to connect to backend... (Attempt {retryCount}/5)
        </p>
      )}
    </div>
  );
}

export default App;
