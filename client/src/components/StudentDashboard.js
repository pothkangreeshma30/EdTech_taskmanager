import React, { useEffect, useState } from "react";
import axios from "axios";

export default function StudentDashboard({ onLogout }) {
  const token = localStorage.getItem("token");
  const [tasks, setTasks] = useState([]);

  const loadTasks = async () => {
    try {
      const res = await axios.get("http://localhost:5000/tasks", {
        headers: { Authorization: `Bearer ${token}` },
      });
      setTasks(res.data);
    } catch (e) {
      console.log(e.response?.data || e);
    }
  };

  useEffect(() => {
    loadTasks();
  }, []);

  return (
    <div style={{ padding: "25px" }}>
      <h1>Student Dashboard</h1>
      <button onClick={onLogout} style={{ float: "right", background: "red", color: "white", padding: "7px 15px", borderRadius: "6px" }}>
        Logout
      </button>

      <h2>My Tasks</h2>
      <table border="1" width="100%">
        <thead>
          <tr>
            <th>Title</th><th>Description</th><th>Due Date</th><th>Status</th>
          </tr>
        </thead>
        <tbody>
          {tasks.map((t) => (
            <tr key={t._id}>
              <td>{t.title}</td>
              <td>{t.description}</td>
              <td>{t.dueDate?.slice(0, 10)}</td>
              <td>{t.status}</td>
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  );
}
