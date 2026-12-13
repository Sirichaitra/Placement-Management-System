const BASE_URL = "http://localhost:8000";

function getAuthHeaders(token) {
  return {
    "Content-Type": "application/json",
    Authorization: `Bearer ${token}`,
  };
}

export async function loginUser(credentials) {
  const response = await fetch(`${BASE_URL}/login`, {
    method: "POST",
    headers: { "Content-Type": "application/json" },
    body: JSON.stringify(credentials),
  });
  return response.json();
}

export async function registerStudent(data) {
  const response = await fetch(`${BASE_URL}/register`, {
    method: "POST",
    headers: { "Content-Type": "application/json" },
    body: JSON.stringify(data),
  });
  return response.json();
}

export async function registerRecruiter(data) {
  const response = await fetch(`${BASE_URL}/register-recruiter`, {
    method: "POST",
    headers: { "Content-Type": "application/json" },
    body: JSON.stringify(data),
  });
  return response.json();
}

export async function fetchJobs(token) {
  const response = await fetch(`${BASE_URL}/jobs`, {
    headers: getAuthHeaders(token),
  });
  return response.json();
}

export async function applyJob(application, token) {
  const response = await fetch(`${BASE_URL}/apply`, {
    method: "POST",
    headers: getAuthHeaders(token),
    body: JSON.stringify(application),
  });
  return response.json();
}

export async function fetchStudentDashboard(token) {
  const response = await fetch(`${BASE_URL}/student/dashboard`, {
    headers: getAuthHeaders(token),
  });
  return response.json();
}

export async function postJob(data, token) {
  const response = await fetch(`${BASE_URL}/job`, {
    method: "POST",
    headers: getAuthHeaders(token),
    body: JSON.stringify(data),
  });
  return response.json();
}

export async function fetchApplications(token) {
  const response = await fetch(`${BASE_URL}/applications`, {
    headers: getAuthHeaders(token),
  });
  return response.json();
}

export async function fetchStudents(token) {
  const response = await fetch(`${BASE_URL}/students`, {
    headers: getAuthHeaders(token),
  });
  return response.json();
}

export async function updateProfile(data, token) {
  const response = await fetch(`${BASE_URL}/student/profile`, {
    method: "PUT",
    headers: getAuthHeaders(token),
    body: JSON.stringify(data),
  });
  return response.json();
}
