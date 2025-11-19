=import { useState } from "react";

const API_URL = "http://localhost:5000";

function Signup() {
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [role, setRole] = useState("student");
  const [teacherId, setTeacherId] = useState(""); // only for students

  const handleSignup = async (e) => {
    e.preventDefault();
    const body = { email, password, role };
    if (role === "student") body.teacherId = teacherId;

    const res = await fetch(`${API_URL}/auth/signup`, {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify(body),
    });
    const data = await res.json();
    alert(data.message);
  };

  return (
    <form onSubmit={handleSignup}>
      <h2>Signup</h2>
      <input type="email" placeholder="Email" value={email} onChange={e => setEmail(e.target.value)} required />
      <input type="password" placeholder="Password" value={password} onChange={e => setPassword(e.target.value)} required />
      <select value={role} onChange={e => setRole(e.target.value)}>
        <option value="student">Student</option>
        <option value="teacher">Teacher</option>
      </select>
      {role === "student" && (
        <input type="text" placeholder="Teacher ID" value={teacherId} onChange={e => setTeacherId(e.target.value)} required />
      )}
      <button type="submit">Signup</button>
    </form>
  );
}

export default Signup;
