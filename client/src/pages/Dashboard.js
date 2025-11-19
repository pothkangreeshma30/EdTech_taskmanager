import { useEffect, useState } from "react";

const API_URL = "http://localhost:5000";

function Dashboard({ token, user }) {
  const [tasks, setTasks] = useState([]);
  const [title, setTitle] = useState("");
  const [description, setDescription] = useState("");
  const [teacherEmail, setTeacherEmail] = useState("");
  const [filter, setFilter] = useState("all");

  // Fetch tasks
  const fetchTasks = async () => {
    const res = await fetch(`${API_URL}/tasks`, {
      headers: { Authorization: `Bearer ${token}` },
    });
    const data = await res.json();
    if (data.success) setTasks(data.tasks);
    else alert(data.message);
  };

  // Fetch teacher info for student
  const fetchTeacher = async () => {
    if (user.role === "student" && user.teacherId) {
      const res = await fetch(`${API_URL}/users/${user.teacherId}`, {
        headers: { Authorization: `Bearer ${token}` },
      });
      const data = await res.json();
      if (data.success) setTeacherEmail(data.user.email);
    }
  };

  useEffect(() => {
    fetchTasks();
    fetchTeacher();
  }, []);

  // Create new task
  const handleCreate = async () => {
    if (!title) return alert("Title is required");
    const res = await fetch(`${API_URL}/tasks`, {
      method: "POST",
      headers: { 
        "Content-Type": "application/json",
        Authorization: `Bearer ${token}`
      },
      body: JSON.stringify({ title, description }),
    });
    const data = await res.json();
    if (data.success) {
      setTitle("");
      setDescription("");
      fetchTasks();
    } else alert(data.message);
  };

  // Update task progress
  const handleUpdate = async (id, progress) => {
    const res = await fetch(`${API_URL}/tasks/${id}`, {
      method: "PUT",
      headers: {
        "Content-Type": "application/json",
        Authorization: `Bearer ${token}`
      },
      body: JSON.stringify({ progress }),
    });
    const data = await res.json();
    if (data.success) fetchTasks();
    else alert(data.message);
  };

  // Delete task
  const handleDelete = async (id) => {
    const res = await fetch(`${API_URL}/tasks/${id}`, {
      method: "DELETE",
      headers: { Authorization: `Bearer ${token}` },
    });
    const data = await res.json();
    if (data.success) fetchTasks();
    else alert(data.message);
  };

  return (
    <div>
      <h2>Dashboard</h2>
      <p>Logged in as: {user?.email} ({user?.role})</p>
      {user.role === "student" && <p>Assigned Teacher: {teacherEmail}</p>}

      <h3>Create Task</h3>
      <input 
        type="text" 
        placeholder="Title" 
        value={title} 
        onChange={e => setTitle(e.target.value)} 
      />
      <input 
        type="text" 
        placeholder="Description" 
        value={description} 
        onChange={e => setDescription(e.target.value)} 
      />
      <button onClick={handleCreate}>Add Task</button>

      <h3>Filter Tasks</h3>
      <select value={filter} onChange={e => setFilter(e.target.value)}>
        <option value="all">All</option>
        <option value="not-started">Not Started</option>
        <option value="in-progress">In Progress</option>
        <option value="completed">Completed</option>
      </select>

      <h3>Tasks</h3>
      <ul>
        {tasks
          .filter(task => filter === "all" || task.progress === filter)
          .map(task => (
            <li key={task._id}>
              <strong>{task.title}</strong>: {task.description} <br />
              Status: 
              <select value={task.progress} onChange={e => handleUpdate(task._id, e.target.value)}>
                <option value="not-started">Not Started</option>
                <option value="in-progress">In Progress</option>
                <option value="completed">Completed</option>
              </select>
              <button onClick={() => handleDelete(task._id)}>Delete</button>
            </li>
        ))}
      </ul>
    </div>
  );
}

export default Dashboard;
