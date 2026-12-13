import React, { useEffect, useState } from "react";
import { useNavigate } from "react-router-dom";
import { fetchJobs, fetchApplications, fetchStudents } from "../api";

function PlacementOfficerDashboard() {
  const navigate = useNavigate();
  const token = localStorage.getItem("placement_token");
  const role = localStorage.getItem("placement_role");
  const [students, setStudents] = useState([]);
  const [jobs, setJobs] = useState([]);
  const [applications, setApplications] = useState([]);

  useEffect(() => {
    if (!token || role !== "officer") {
      navigate("/");
      return;
    }
    loadData();
  }, [token, role, navigate]);

  const loadData = async () => {
    const [studentData, jobData, applicationData] = await Promise.all([fetchStudents(token), fetchJobs(token), fetchApplications(token)]);
    setStudents(studentData || []);
    setJobs(jobData || []);
    setApplications(applicationData || []);
  };

  const handleLogout = () => {
    localStorage.removeItem("placement_token");
    localStorage.removeItem("placement_role");
    navigate("/");
  };

  const placedCount = applications.filter((app) => app.status === "Selected").length;
  const placementPercent = students.length ? ((placedCount / students.length) * 100).toFixed(1) : 0;

  return (
    <div style={{ padding: 24 }}>
      <div style={{ display: "flex", justifyContent: "space-between", alignItems: "center", marginBottom: 24 }}>
        <h1>Placement Officer Dashboard</h1>
        <button onClick={handleLogout} style={{ padding: "10px 18px", borderRadius: 8, border: "none", backgroundColor: "#ef4444", color: "white" }}>Logout</button>
      </div>
      <div style={{ display: "grid", gap: 16, gridTemplateColumns: "repeat(auto-fit, minmax(220px, 1fr))", marginBottom: 24 }}>
        <div style={{ padding: 18, backgroundColor: "white", borderRadius: 14 }}>Total Students<br/><strong>{students.length}</strong></div>
        <div style={{ padding: 18, backgroundColor: "white", borderRadius: 14 }}>Jobs Posted<br/><strong>{jobs.length}</strong></div>
        <div style={{ padding: 18, backgroundColor: "white", borderRadius: 14 }}>Students Placed<br/><strong>{placedCount}</strong></div>
        <div style={{ padding: 18, backgroundColor: "white", borderRadius: 14 }}>Placement %<br/><strong>{placementPercent}%</strong></div>
      </div>
      <div style={{ display: "grid", gap: 20, gridTemplateColumns: "1fr 1fr" }}>
        <div style={{ padding: 22, backgroundColor: "white", borderRadius: 16 }}>
          <h2>Manage Students</h2>
          {students.length === 0 ? <p>No student profiles yet.</p> : (
            <table style={{ width: "100%", borderCollapse: "collapse" }}>
              <thead>
                <tr style={{ textAlign: "left", borderBottom: "1px solid #e5e7eb" }}>
                  <th style={{ padding: 10 }}>Name</th>
                  <th style={{ padding: 10 }}>Email</th>
                  <th style={{ padding: 10 }}>CGPA</th>
                </tr>
              </thead>
              <tbody>
                {students.map((student) => (
                  <tr key={student.email} style={{ borderBottom: "1px solid #f1f5f9" }}>
                    <td style={{ padding: 10 }}>{student.name}</td>
                    <td style={{ padding: 10 }}>{student.email}</td>
                    <td style={{ padding: 10 }}>{student.cgpa || "-"}</td>
                  </tr>
                ))}
              </tbody>
            </table>
          )}
        </div>
        <div style={{ padding: 22, backgroundColor: "white", borderRadius: 16 }}>
          <h2>Company & Job Overview</h2>
          {jobs.length === 0 ? <p>No jobs posted yet.</p> : (
            <table style={{ width: "100%", borderCollapse: "collapse" }}>
              <thead>
                <tr style={{ textAlign: "left", borderBottom: "1px solid #e5e7eb" }}>
                  <th style={{ padding: 10 }}>Company</th>
                  <th style={{ padding: 10 }}>Role</th>
                  <th style={{ padding: 10 }}>Package</th>
                </tr>
              </thead>
              <tbody>
                {jobs.map((job) => (
                  <tr key={job.id} style={{ borderBottom: "1px solid #f1f5f9" }}>
                    <td style={{ padding: 10 }}>{job.company_name}</td>
                    <td style={{ padding: 10 }}>{job.role}</td>
                    <td style={{ padding: 10 }}>{job.package}</td>
                  </tr>
                ))}
              </tbody>
            </table>
          )}
        </div>
      </div>
      <div style={{ marginTop: 24, padding: 22, backgroundColor: "white", borderRadius: 16 }}>
        <h2>Placement Report</h2>
        {applications.length === 0 ? <p>No placement activity yet.</p> : (
          <table style={{ width: "100%", borderCollapse: "collapse" }}>
            <thead>
              <tr style={{ textAlign: "left", borderBottom: "1px solid #e5e7eb" }}>
                <th style={{ padding: 10 }}>Student</th>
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
    </div>
  );
}

export default PlacementOfficerDashboard;
