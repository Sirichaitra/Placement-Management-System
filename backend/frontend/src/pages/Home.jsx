import { Link } from "react-router-dom";

function Home() {

    return (

        <div
            className="container-fluid"
            style={{
                minHeight: "92vh",
                background: "linear-gradient(135deg,#2563eb,#06b6d4)",
                color: "white"
            }}
        >

            <div className="container py-5">

                {/* Hero Section */}

                <div className="row align-items-center">

                    <div className="col-lg-6">

                        <h1 className="display-3 fw-bold">

                            AI Placement
                            <br />
                            Management System

                        </h1>

                        <p className="lead mt-4">

                            A complete campus recruitment platform where
                            students register, recruiters post jobs,
                            students apply for opportunities,
                            and administrators monitor placement
                            statistics through an interactive dashboard.

                        </p>

                        <div className="mt-5">

                            <Link
                                to="/student/register"
                                className="btn btn-light btn-lg me-3"
                            >
                                Student Portal
                            </Link>

                            <Link
                                to="/recruiter/register"
                                className="btn btn-warning btn-lg"
                            >
                                Recruiter Portal
                            </Link>

                        </div>

                    </div>

                    <div className="col-lg-6 text-center">

                        <img
                            src="https://cdn-icons-png.flaticon.com/512/3135/3135715.png"
                            alt="Placement"
                            className="img-fluid"
                            style={{
                                maxWidth: "420px"
                            }}
                        />

                    </div>

                </div>

                {/* Feature Cards */}

                <div className="row mt-5">

                    {/* Student */}

                    <div className="col-md-3 mb-4">

                        <Link
                            to="/student/register"
                            style={{
                                textDecoration: "none",
                                color: "inherit"
                            }}
                        >

                            <div className="card shadow-lg text-center h-100">

                                <div className="card-body">

                                    <h1>👨‍🎓</h1>

                                    <h4 className="mt-3">

                                        Students

                                    </h4>

                                    <p>

                                        Register,
                                        Login,
                                        View Jobs,
                                        Apply for Jobs.

                                    </p>

                                </div>

                            </div>

                        </Link>

                    </div>

                    {/* Recruiter */}

                    <div className="col-md-3 mb-4">

                        <Link
                            to="/recruiter/register"
                            style={{
                                textDecoration: "none",
                                color: "inherit"
                            }}
                        >

                            <div className="card shadow-lg text-center h-100">

                                <div className="card-body">

                                    <h1>🏢</h1>

                                    <h4 className="mt-3">

                                        Recruiters

                                    </h4>

                                    <p>

                                        Register,
                                        Login,
                                        Post Jobs,
                                        Manage Recruitment.

                                    </p>

                                </div>

                            </div>

                        </Link>

                    </div>

                    {/* Jobs */}

                    <div className="col-md-3 mb-4">

                        <Link
                            to="/jobs"
                            style={{
                                textDecoration: "none",
                                color: "inherit"
                            }}
                        >

                            <div className="card shadow-lg text-center h-100">

                                <div className="card-body">

                                    <h1>💼</h1>

                                    <h4 className="mt-3">

                                        Job Portal

                                    </h4>

                                    <p>

                                        Explore opportunities
                                        from multiple companies
                                        and apply instantly.

                                    </p>

                                </div>

                            </div>

                        </Link>

                    </div>

                    {/* Dashboard */}

                    <div className="col-md-3 mb-4">

                        <Link
                            to="/dashboard"
                            style={{
                                textDecoration: "none",
                                color: "inherit"
                            }}
                        >

                            <div className="card shadow-lg text-center h-100">

                                <div className="card-body">

                                    <h1>📊</h1>

                                    <h4 className="mt-3">

                                        Analytics

                                    </h4>

                                    <p>

                                        Dashboard,
                                        Company Statistics,
                                        Package Analysis,
                                        Placement Reports.

                                    </p>

                                </div>

                            </div>

                        </Link>

                    </div>

                </div>

                {/* Workflow */}

                <div className="row mt-5">

                    <div className="col-md-12">

                        <div
                            className="card shadow-lg p-5"
                            style={{
                                borderRadius: "20px"
                            }}
                        >

                            <h2
                                className="text-center text-primary mb-5"
                            >

                                Project Workflow

                            </h2>

                            <div className="row text-center">

                                <div className="col-md-2">

                                    <h1>👨‍🎓</h1>

                                    <strong>

                                        Student Register

                                    </strong>

                                </div>

                                <div className="col-md-1">

                                    <h2>➜</h2>

                                </div>

                                <div className="col-md-2">

                                    <h1>🔐</h1>

                                    <strong>

                                        Login

                                    </strong>

                                </div>

                                <div className="col-md-1">

                                    <h2>➜</h2>

                                </div>

                                <div className="col-md-2">

                                    <h1>💼</h1>

                                    <strong>

                                        Apply Jobs

                                    </strong>

                                </div>

                                <div className="col-md-1">

                                    <h2>➜</h2>

                                </div>

                                <div className="col-md-3">

                                    <h1>📈</h1>

                                    <strong>

                                        Placement Dashboard

                                    </strong>

                                </div>

                            </div>

                        </div>

                    </div>

                </div>

            </div>

        </div>

    );

}

export default Home;