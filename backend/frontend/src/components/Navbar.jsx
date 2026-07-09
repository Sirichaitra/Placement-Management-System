import { Link } from "react-router-dom";
import LogoutButton from "./LogoutButton";

function Navbar() {

    const studentId = localStorage.getItem("student_id");
    const recruiterId = localStorage.getItem("recruiter_id");

    return (

        <nav
            className="navbar navbar-expand-lg navbar-dark"
            style={{
                background: "linear-gradient(90deg,#0f172a,#1e3a8a)"
            }}
        >

            <div className="container">

                <Link
                    className="navbar-brand fw-bold fs-3"
                    to="/"
                >
                    🎓 Placement Portal
                </Link>

                <button
                    className="navbar-toggler"
                    type="button"
                    data-bs-toggle="collapse"
                    data-bs-target="#navbarNav"
                >
                    <span className="navbar-toggler-icon"></span>
                </button>

                <div
                    className="collapse navbar-collapse"
                    id="navbarNav"
                >

                    <ul className="navbar-nav ms-auto align-items-center">

                        <li className="nav-item mx-2">
                            <Link
                                className="nav-link"
                                to="/"
                            >
                                🏠 Home
                            </Link>
                        </li>

                        <li className="nav-item mx-2">
                            <Link
                                className="nav-link"
                                to="/dashboard"
                            >
                                📊 Dashboard
                            </Link>
                        </li>

                        <li className="nav-item mx-2">
                            <Link
                                className="nav-link"
                                to="/jobs"
                            >
                                💼 Jobs
                            </Link>
                        </li>

                        {

                            !studentId && !recruiterId &&

                            <>

                                <li className="nav-item mx-2">

                                    <Link
                                        className="nav-link"
                                        to="/student/register"
                                    >
                                        👨‍🎓 Student
                                    </Link>

                                </li>

                                <li className="nav-item mx-2">

                                    <Link
                                        className="nav-link"
                                        to="/recruiter/register"
                                    >
                                        🏢 Recruiter
                                    </Link>

                                </li>

                            </>

                        }

                        {

                            studentId &&

                            <li className="nav-item mx-2">

                                <Link
                                    className="nav-link"
                                    to="/student-dashboard"
                                >
                                    👤 My Dashboard
                                </Link>

                            </li>

                        }

                        {

                            recruiterId &&

                            <li className="nav-item mx-2">

                                <Link
                                    className="nav-link"
                                    to="/recruiter-dashboard"
                                >
                                    🏢 Recruiter Dashboard
                                </Link>

                            </li>

                        }

                        {

                            (studentId || recruiterId) &&

                            <li className="nav-item ms-3">

                                <LogoutButton />

                            </li>

                        }

                    </ul>

                </div>

            </div>

        </nav>

    );

}

export default Navbar;