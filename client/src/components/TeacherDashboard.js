import React, { useState, useEffect } from "react";
import axios from "axios";

export default function TeacherDashboard({ onLogout }) {
  const token = localStorage.getItem("token");
  const user = JSON.parse(localStorage.getItem("user"));

  const [students, setStudents] = useState([]);
  const [tasks, setTasks] = useState([]);
  const [selectedStudent, setSelectedStudent] = useState("");
  const [title, setTitle] = useState("");
  const [description, setDescription] = useState("");
  const [dueDate, setDueDate] = useState("");
  const [status, setStatus] = useState("Not started");

  // Load students
  const loadStudents = async () => {
    try {
      const res = await axios.get("http://localhost:5000/users/my-students", {
        headers: { Authorization: `Bearer ${token}` },
      });
      setStudents(res.data);
    } catch (e) {
      console.log(e.response?.data || e);
    }
  };

  // Load tasks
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
    loadStudents();
    loadTasks();
  }, []);

  // Create task
  const handleSubmit = async (e) => {
    e.preventDefault();
    if (!selectedStudent) return alert("Please select a student");

    try {
      await axios.post(
        "http://localhost:5000/tasks",
        { user: selectedStudent, title, description, dueDate, status },
        { headers: { Authorization: `Bearer ${token}` } }
      );
      alert("Task Created");
      loadTasks();
    } catch (e) {
      console.log(e.response?.data || e);
    }
  };

  // Update status
  const handleStatusUpdate = async (id, newStatus) => {
    try {
      await axios.put(
        `http://localhost:5000/tasks/${id}`,
        { status: newStatus },
        { headers: { Authorization: `Bearer ${token}` } }
      );
      loadTasks();
    } catch (e) {
      console.log(e.response?.data || e);
    }
  };

  // Delete task
  const handleDelete = async (id) => {
    if (!window.confirm("Delete this task?")) return;
    try {
      await axios.delete(`http://localhost:5000/tasks/${id}`, {
        headers: { Authorization: `Bearer ${token}` },
      });
      loadTasks();
    } catch (e) {
      console.log(e.response?.data || e);
    }
  };

  return (
    <div style={{ padding: "25px" }}>
      <h1>Teacher Dashboard</h1>
      <button
        onClick={onLogout}
        style={{ float: "right", background: "red", color: "white", padding: "7px 15px", borderRadius: "6px" }}
      >
        Logout
      </button>

      <h2>Create Task for Student</h2>
      <form onSubmit={handleSubmit} style={{ background: "#f8f8f8", padding: "20px", borderRadius: "10px", marginBottom: "25px" }}>
        <select value={selectedStudent} onChange={(e) => setSelectedStudent(e.target.value)} style={{ marginRight: "10px" }}>
          <option value="">Select Student</option>
          {students.map((s) => (
            <option key={s._id} value={s._id}>{s.email}</option>
          ))}
        </select>

        <input type="text" placeholder="Task title" value={title} onChange={(e) => setTitle(e.target.value)} required style={{ width: "20%", marginRight: "10px" }}/>
        <input type="text" placeholder="Task description" value={description} onChange={(e) => setDescription(e.target.value)} style={{ width: "20%", marginRight: "10px" }}/>
        <input type="date" value={dueDate} onChange={(e) => setDueDate(e.target.value)} required style={{ marginRight: "10px" }}/>
        <select value={status} onChange={(e) => setStatus(e.target.value)} style={{ marginRight: "10px" }}>
          <option>Not started</option>
          <option>In progress</option>
          <option>Completed</option>
        </select>
        <button type="submit" style={{ background: "#0066ff", color: "white", padding: "8px 20px", borderRadius: "6px" }}>Add Task</button>
      </form>

      <h2>All Tasks</h2>
      <table border="1" width="100%">
        <thead>
          <tr>
            <th>Student</th><th>Title</th><th>Description</th><th>Due Date</th><th>Status</th><th>Change Status</th><th>Delete</th>
          </tr>
        </thead>
        <tbody>
          {tasks.map((t) => (
            <tr key={t._id}>
              <td>{t.user?.email}</td>
              <td>{t.title}</td>
              <td>{t.description}</td>
              <td>{t.dueDate?.slice(0, 10)}</td>
              <td>{t.status}</td>
              <td>
                <select value={t.status} onChange={(e) => handleStatusUpdate(t._id, e.target.value)}>
                  <option>Not started</option>
                  <option>In progress</option>
                  <option>Completed</option>
                </select>
              </td>
              <td>
                <button onClick={() => handleDelete(t._id)} style={{ padding: "5px 12px", background: "red", color: "white", borderRadius: "5px" }}>Delete</button>
              </td>
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  );
}