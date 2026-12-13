import React, { useEffect, useState } from "react";
import { useNavigate } from "react-router-dom";
import { fetchJobs, fetchApplications, postJob } from "../api";

function RecruiterDashboard() {
  const navigate = useNavigate();
  const token = localStorage.getItem("placement_token");
  const role = localStorage.getItem("placement_role");
  const [jobs, setJobs] = useState([]);
  const [applications, setApplications] = useState([]);
  const [form, setForm] = useState({ company_name: "", role: "", package: "", eligibility_cgpa: "", description: "" });
  const [message, setMessage] = useState("");

  useEffect(() => {
    if (!token || role !== "recruiter") {
      navigate("/");
      return;
    }
    loadData();
  }, [token, role, navigate]);

  const loadData = async () => {
    const [jobData, appData] = await Promise.all([fetchJobs(token), fetchApplications(token)]);
    setJobs(jobData || []);
    setApplications(appData || []);
  };

  const handlePostJob = async () => {
    const response = await postJob({
      company_name: form.company_name,
      role: form.role,
      package: form.package,
      eligibility_cgpa: parseFloat(form.eligibility_cgpa) || 0,
      description: form.description,
    }, token);
    if (response.job_id) {
      setMessage("Job posted successfully.");
      setForm({ company_name: "", role: "", package: "", eligibility_cgpa: "", description: "" });
      loadData();
    } else {
      setMessage(response.detail || "Unable to post job.");
    }
  };

  const handleLogout = () => {
    localStorage.removeItem("placement_token");
    localStorage.removeItem("placement_role");
    navigate("/");
  };

  return (
    <div style={{ padding: 24 }}>
      <div style={{ display: "flex", justifyContent: "space-between", alignItems: "center", marginBottom: 24 }}>
        <h1>Recruiter Dashboard</h1>
        <button onClick={handleLogout} style={{ padding: "10px 18px", borderRadius: 8, border: "none", backgroundColor: "#ef4444", color: "white" }}>Logout</button>
      </div>
      <div style={{ display: "grid", gap: 20, gridTemplateColumns: "1.2fr 0.8fr", marginBottom: 24 }}>
        <div style={{ padding: 22, backgroundColor: "white", borderRadius: 16 }}>
          <h2>Jobs Posted</h2>
          {jobs.length === 0 ? <p>No jobs posted yet.</p> : jobs.map((job) => (
            <div key={job.id} style={{ marginBottom: 16, border: "1px solid #e5e7eb", borderRadius: 12, padding: 14 }}>
              <h3>{job.company_name} - {job.role}</h3>
              <p>Package: {job.package}</p>
              <p>Eligibility CGPA: {job.eligibility_cgpa}</p>
            </div>
          ))}
        </div>
        <div style={{ padding: 22, backgroundColor: "white", borderRadius: 16 }}>
          <h2>Post New Job</h2>
          <input style={{ width: "100%", padding: 10, marginBottom: 10, borderRadius: 8, border: "1px solid #cbd5e1" }} name="company_name" placeholder="Company" value={form.company_name} onChange={(e) => setForm({ ...form, company_name: e.target.value })} />
          <input style={{ width: "100%", padding: 10, marginBottom: 10, borderRadius: 8, border: "1px solid #cbd5e1" }} name="role" placeholder="Role" value={form.role} onChange={(e) => setForm({ ...form, role: e.target.value })} />
          <input style={{ width: "100%", padding: 10, marginBottom: 10, borderRadius: 8, border: "1px solid #cbd5e1" }} name="package" placeholder="Package" value={form.package} onChange={(e) => setForm({ ...form, package: e.target.value })} />
          <input style={{ width: "100%", padding: 10, marginBottom: 10, borderRadius: 8, border: "1px solid #cbd5e1" }} name="eligibility_cgpa" placeholder="Eligibility CGPA" value={form.eligibility_cgpa} onChange={(e) => setForm({ ...form, eligibility_cgpa: e.target.value })} />
          <textarea style={{ width: "100%", padding: 10, marginBottom: 12, borderRadius: 8, border: "1px solid #cbd5e1", minHeight: 100 }} name="description" placeholder="Description" value={form.description} onChange={(e) => setForm({ ...form, description: e.target.value })} />
          <button style={{ padding: "10px 18px", borderRadius: 8, border: "none", backgroundColor: "#2563eb", color: "white" }} onClick={handlePostJob}>Post Job</button>
        </div>
      </div>
      <div style={{ padding: 22, backgroundColor: "white", borderRadius: 16 }}>
        <h2>Applicants</h2>
        {applications.length === 0 ? <p>No applications yet.</p> : (
          <table style={{ width: "100%", borderCollapse: "collapse" }}>
            <thead>
              <tr style={{ textAlign: "left", borderBottom: "1px solid #e5e7eb" }}>
                <th style={{ padding: 10 }}>Name</th>
                <th style={{ padding: 10 }}>Company</th>
                <th style={{ padding: 10 }}>Role</th>
                <th style={{ padding: 10 }}>Status</th>
              </tr>
            </thead>
            <tbody>
              {applications.map((app) => (
                <tr key={app.id} style={{ borderBottom: "1px solid #f1f5f9" }}>
                  <td style={{ padding: 10 }}>{app.student_name}</td>
                  <td style={{ padding: 10 }}>{app.company_name}</td>
                  <td style={{ padding: 10 }}>{app.job_role}</td>
                  <td style={{ padding: 10 }}>{app.status}</td>
                </tr>
              ))}
            </tbody>
          </table>
        )}
      </div>
      {message && <div style={{ marginTop: 18, color: "#166534" }}>{message}</div>}
    </div>
  );
}

export default RecruiterDashboard;
