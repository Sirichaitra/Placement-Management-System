import React, { useState } from "react";
import { useNavigate } from "react-router-dom";
import { loginUser, registerStudent, registerRecruiter } from "../api";

const formCard = { backgroundColor: "#ffffff", padding: 24, borderRadius: 12, boxShadow: "0 8px 24px rgba(0, 0, 0, 0.08)", width: "100%", maxWidth: 480 };
const inputStyle = { width: "100%", padding: 10, marginBottom: 12, borderRadius: 6, border: "1px solid #d1d9e6" };
const buttonStyle = { width: "100%", padding: 12, borderRadius: 8, border: "none", backgroundColor: "#2563eb", color: "white", cursor: "pointer" };

function Login() {
  const [isRegister, setIsRegister] = useState(false);
  const [role, setRole] = useState("student");
  const [form, setForm] = useState({ email: "", password: "", name: "", branch: "", cgpa: "", skills: "", projects: "", resume: "", company: "" });
  const [message, setMessage] = useState("");
  const navigate = useNavigate();

  const handleChange = (e) => {
    setForm((prev) => ({ ...prev, [e.target.name]: e.target.value }));
  };

  const handleLogin = async (e) => {
    e.preventDefault();
    const response = await loginUser({ email: form.email, password: form.password });
    if (response.access_token) {
      localStorage.setItem("placement_token", response.access_token);
      localStorage.setItem("placement_role", response.role);
      const destination = response.role === "student" ? "/student" : response.role === "recruiter" ? "/recruiter" : "/";
      navigate(destination);
    } else {
      setMessage(response.detail || "Invalid login credentials.");
    }
  };

  const handleRegister = async (e) => {
    e.preventDefault();
    if (role === "student") {
      const response = await registerStudent({
        name: form.name,
        email: form.email,
        password: form.password,
        branch: form.branch,
        cgpa: parseFloat(form.cgpa) || 0,
        skills: form.skills,
        projects: form.projects,
        resume: form.resume,
      });
      setMessage(response.message || "Student registration complete.");
    } else {
      const response = await registerRecruiter({
        name: form.name,
        email: form.email,
        password: form.password,
        company: form.company,
        role: role,
      });
      setMessage(response.message || `${role.charAt(0).toUpperCase() + role.slice(1)} registration complete.`);
    }
  };

  return (
    <div style={{ display: "flex", justifyContent: "center", alignItems: "center", minHeight: "100vh", padding: 24 }}>
      <div style={formCard}>
        <h2>{isRegister ? "Register" : "Login"}</h2>
        <div style={{ display: "flex", gap: 12, marginBottom: 18 }}>
          <button style={{ flex: 1, padding: 10, borderRadius: 8, border: role === "student" ? "2px solid #2563eb" : "1px solid #cbd5e1", backgroundColor: "white" }} onClick={() => setRole("student")}>Student</button>
          <button style={{ flex: 1, padding: 10, borderRadius: 8, border: role === "recruiter" ? "2px solid #2563eb" : "1px solid #cbd5e1", backgroundColor: "white" }} onClick={() => setRole("recruiter")}>Recruiter</button>
          <button style={{ flex: 1, padding: 10, borderRadius: 8, border: role === "officer" ? "2px solid #2563eb" : "1px solid #cbd5e1", backgroundColor: "white" }} onClick={() => setRole("officer")}>Officer</button>
        </div>
        {isRegister && (
          <>
            <input style={inputStyle} type="text" name="name" placeholder="Name" value={form.name} onChange={handleChange} />
            {role === "student" ? (
              <>
                <input style={inputStyle} type="text" name="branch" placeholder="Branch" value={form.branch} onChange={handleChange} />
                <input style={inputStyle} type="text" name="cgpa" placeholder="CGPA" value={form.cgpa} onChange={handleChange} />
                <input style={inputStyle} type="text" name="skills" placeholder="Skills (comma separated)" value={form.skills} onChange={handleChange} />
                <input style={inputStyle} type="text" name="projects" placeholder="Projects" value={form.projects} onChange={handleChange} />
                <input style={inputStyle} type="text" name="resume" placeholder="Resume URL" value={form.resume} onChange={handleChange} />
              </>
            ) : (
              <input style={inputStyle} type="text" name="company" placeholder="Company Name" value={form.company} onChange={handleChange} />
            )}
          </>
        )}
        <input style={inputStyle} type="email" name="email" placeholder="Email" value={form.email} onChange={handleChange} />
        <input style={inputStyle} type="password" name="password" placeholder="Password" value={form.password} onChange={handleChange} />
        <button style={buttonStyle} onClick={isRegister ? handleRegister : handleLogin}>{isRegister ? "Register" : "Login"}</button>
        <p style={{ marginTop: 16, color: "#334155" }}>
          {isRegister ? "Already have an account? " : "Need a new account? "}
          <span onClick={() => { setIsRegister(!isRegister); setMessage(""); }} style={{ color: "#2563eb", cursor: "pointer" }}>
            {isRegister ? "Login" : "Register"}
          </span>
        </p>
        {message && <div style={{ marginTop: 12, color: "#b91c1c" }}>{message}</div>}
      </div>
    </div>
  );
}

export default Login;
