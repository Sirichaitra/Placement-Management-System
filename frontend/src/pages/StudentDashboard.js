import React, { useEffect, useState } from "react";
import { useNavigate } from "react-router-dom";
import { fetchJobs, fetchStudentDashboard, applyJob, updateProfile } from "../api";

function StudentDashboard() {
  const navigate = useNavigate();
  const token = localStorage.getItem("placement_token");
  const role = localStorage.getItem("placement_role");
  const [jobs, setJobs] = useState([]);
  const [dashboard, setDashboard] = useState(null);
  const [loading, setLoading] = useState(true);
  const [profile, setProfile] = useState({ branch: "", cgpa: "", skills: "", projects: "", resume: "" });
  const [message, setMessage] = useState("");

  const parseJwt = (token) => {
    try {
      return JSON.parse(window.atob(token.split(".")[1]));
    } catch {
      return null;
    }
  };

  useEffect(() => {
    if (!token || role !== "student") {
      navigate("/");
      return;
    }
    loadData();
  }, [token, role, navigate]);

  const loadData = async () => {
    setLoading(true);
    const [jobData, dashData] = await Promise.all([fetchJobs(token), fetchStudentDashboard(token)]);
    setJobs(jobData || []);
    setDashboard(dashData || {});
    setLoading(false);
  };

  const handleApply = async (jobId) => {
    const payload = parseJwt(token);
    const studentId = payload?.id;
    if (!studentId) {
      setMessage("Unable to confirm student identity.");
      return;
    }
    const response = await applyJob({ student_id: studentId, job_id: jobId }, token);
    if (response.application_id) {
      setMessage("Application submitted successfully.");
      await loadData();
    } else {
      setMessage(response.detail || "Unable to apply. Please try again.");
    }
  };

  const handleLogout = () => {
    localStorage.removeItem("placement_token");
    localStorage.removeItem("placement_role");
    navigate("/");
  };

  const handleProfileUpdate = async () => {
    const response = await updateProfile(profile, token);
    setMessage(response.message || "Profile updated.");
  };

  return (
    <div style={{ padding: 24 }}>
      <div style={{ display: "flex", justifyContent: "space-between", alignItems: "center", marginBottom: 24 }}>
        <h1>Student Dashboard</h1>
        <button onClick={handleLogout} style={{ padding: "10px 18px", borderRadius: 8, border: "none", backgroundColor: "#ef4444", color: "white" }}>Logout</button>
      </div>
      {loading ? (
        <p>Loading dashboard...</p>
      ) : (
        <>
          <div style={{ display: "grid", gap: 16, gridTemplateColumns: "repeat(auto-fit, minmax(220px, 1fr))", marginBottom: 24 }}>
            <div style={{ padding: 18, backgroundColor: "white", borderRadius: 14 }}>Total Applied<br/><strong>{dashboard.total_applied}</strong></div>
            <div style={{ padding: 18, backgroundColor: "white", borderRadius: 14 }}>Shortlisted<br/><strong>{dashboard.total_shortlisted}</strong></div>
            <div style={{ padding: 18, backgroundColor: "white", borderRadius: 14 }}>Interview Scheduled<br/><strong>{dashboard.total_scheduled}</strong></div>
            <div style={{ padding: 18, backgroundColor: "white", borderRadius: 14 }}>Selected<br/><strong>{dashboard.total_selected}</strong></div>
            <div style={{ padding: 18, backgroundColor: "white", borderRadius: 14 }}>Rejected<br/><strong>{dashboard.total_rejected}</strong></div>
          </div>
          <div style={{ display: "grid", gap: 20, gridTemplateColumns: "1.3fr 0.7fr", marginBottom: 24 }}>
            <div style={{ padding: 22, backgroundColor: "white", borderRadius: 16 }}>
              <h2>Available Jobs</h2>
              {jobs.length === 0 ? <p>No jobs available yet.</p> : jobs.map((job) => (
                <div key={job.id} style={{ marginBottom: 16, border: "1px solid #e5e7eb", borderRadius: 12, padding: 14 }}>
                  <h3>{job.company_name} - {job.role}</h3>
                  <p>Package: {job.package}</p>
                  <p>Eligibility CGPA: {job.eligibility_cgpa}</p>
                  <button style={{ marginTop: 8, padding: "8px 14px", borderRadius: 8, border: "none", backgroundColor: "#2563eb", color: "white" }} onClick={() => handleApply(job.id)}>Apply</button>
                </div>
              ))}
            </div>
            <div style={{ padding: 22, backgroundColor: "white", borderRadius: 16 }}>
              <h2>Update Profile</h2>
              <label>Branch</label>
              <input style={{ width: "100%", padding: 10, marginBottom: 10, borderRadius: 8, border: "1px solid #cbd5e1" }} name="branch" value={profile.branch} onChange={(e) => setProfile({ ...profile, branch: e.target.value })} />
              <label>CGPA</label>
              <input style={{ width: "100%", padding: 10, marginBottom: 10, borderRadius: 8, border: "1px solid #cbd5e1" }} name="cgpa" value={profile.cgpa} onChange={(e) => setProfile({ ...profile, cgpa: e.target.value })} />
              <label>Skills</label>
              <input style={{ width: "100%", padding: 10, marginBottom: 10, borderRadius: 8, border: "1px solid #cbd5e1" }} name="skills" value={profile.skills} onChange={(e) => setProfile({ ...profile, skills: e.target.value })} />
              <label>Projects</label>
              <input style={{ width: "100%", padding: 10, marginBottom: 10, borderRadius: 8, border: "1px solid #cbd5e1" }} name="projects" value={profile.projects} onChange={(e) => setProfile({ ...profile, projects: e.target.value })} />
              <label>Resume URL</label>
              <input style={{ width: "100%", padding: 10, marginBottom: 14, borderRadius: 8, border: "1px solid #cbd5e1" }} name="resume" value={profile.resume} onChange={(e) => setProfile({ ...profile, resume: e.target.value })} />
              <button style={{ padding: "10px 18px", borderRadius: 8, border: "none", backgroundColor: "#10b981", color: "white" }} onClick={handleProfileUpdate}>Save Profile</button>
            </div>
          </div>
          <div style={{ padding: 22, backgroundColor: "white", borderRadius: 16 }}>
            <h2>Application Status</h2>
            {dashboard.applications.length === 0 ? (
              <p>No applications yet.</p>
            ) : (
              <table style={{ width: "100%", borderCollapse: "collapse" }}>
                <thead>
                  <tr style={{ textAlign: "left", borderBottom: "1px solid #e5e7eb" }}>
                    <th style={{ padding: 10 }}>Company</th>
                    <th style={{ padding: 10 }}>Role</th>
                    <th style={{ padding: 10 }}>Status</th>
                  </tr>
                </thead>
                <tbody>
                  {dashboard.applications.map((app) => (
                    <tr key={app.id} style={{ borderBottom: "1px solid #f1f5f9" }}>
                      <td style={{ padding: 10 }}>{app.company_name}</td>
                      <td style={{ padding: 10 }}>{app.job_role}</td>
                      <td style={{ padding: 10 }}>{app.status}</td>
                    </tr>
                  ))}
                </tbody>
              </table>
            )}
          </div>
        </>
      )}
      {message && <p style={{ marginTop: 18, color: "#0f766e" }}>{message}</p>}
    </div>
  );
}

export default StudentDashboard;
