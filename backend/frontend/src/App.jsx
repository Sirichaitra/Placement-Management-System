import { BrowserRouter, Routes, Route } from "react-router-dom";

import Navbar from "./components/Navbar";

import Home from "./pages/Home";
import Dashboard from "./pages/Dashboard";
import StudentRegister from "./pages/StudentRegister";
import StudentLogin from "./pages/StudentLogin";
import RecruiterRegister from "./pages/RecruiterRegister";
import RecruiterLogin from "./pages/RecruiterLogin";
import Jobs from "./pages/Jobs";
import PostJob from "./pages/PostJob";
import StudentDashboard from "./pages/StudentDashboard";
import RecruiterDashboard from "./pages/RecruiterDashboard";
import Footer from "./components/Footer";

function App() {
  return (
    <BrowserRouter>

      <Navbar />

      <Routes>

        <Route path="/" element={<Home />} />

        <Route path="/dashboard" element={<Dashboard />} />

        <Route path="/student/register" element={<StudentRegister />} />

        <Route path="/student/login" element={<StudentLogin />} />

        <Route path="/recruiter/register" element={<RecruiterRegister />} />

        <Route path="/recruiter/login" element={<RecruiterLogin />} />

        <Route path="/jobs" element={<Jobs />} />

        <Route path="/post-job" element={<PostJob />} />

        <Route
          path="/student-dashboard"
          element={<StudentDashboard />}
        />

        <Route
          path="/recruiter-dashboard"
          element={<RecruiterDashboard />}
        />



      </Routes>

      <Footer />

    </BrowserRouter>
  );
}

export default App;