import { useEffect, useState } from "react";
import { Link } from "react-router-dom";
import api from "../services/api";

function StudentDashboard() {

    const studentId = localStorage.getItem("student_id");
    const studentName = localStorage.getItem("student_name") || "Student";

    const [applications, setApplications] = useState([]);
    const [loading, setLoading] = useState(true);

    useEffect(() => {
        loadApplications();
    }, []);

    const loadApplications = async () => {

        try {

            const response = await api.get(
                `/applications/student/${studentId}`
            );

            setApplications(response.data);

        }

        catch (error) {

            console.log(error);

        }

        finally {

            setLoading(false);

        }

    };

    return (

        <div className="container mt-5">

            {/* Welcome Card */}

            <div
                className="card shadow-lg text-white mb-5"
                style={{
                    background:
                        "linear-gradient(135deg,#2563eb,#06b6d4)",
                    borderRadius: "20px"
                }}
            >

                <div className="card-body">

                    <h2>

                        👋 Welcome, {studentName}

                    </h2>

                    <p>

                        View your job applications and
                        explore new opportunities.

                    </p>

                </div>

            </div>

            {/* Statistics */}

            <div className="row mb-5">

                <div className="col-md-4">

                    <div className="card shadow text-center p-4">

                        <h5>

                            Total Applications

                        </h5>

                        <h1
                            className="text-primary"
                        >

                            {applications.length}

                        </h1>

                    </div>

                </div>

                <div className="col-md-4">

                    <div className="card shadow text-center p-4">

                        <h5>

                            Available Jobs

                        </h5>

                        <Link
                            className="btn btn-success mt-3"
                            to="/jobs"
                        >

                            View Jobs

                        </Link>

                    </div>

                </div>

                <div className="col-md-4">

                    <div className="card shadow text-center p-4">

                        <h5>

                            Dashboard

                        </h5>

                        <Link
                            className="btn btn-primary mt-3"
                            to="/dashboard"
                        >

                            Open Dashboard

                        </Link>

                    </div>

                </div>

            </div>

            <h2 className="mb-4">

                📄 My Applications

            </h2>

            {

                loading ?

                    <div className="text-center">

                        <h4>

                            Loading...

                        </h4>

                    </div>

                    :

                    applications.length === 0 ?

                        <div className="alert alert-warning">

                            You haven't applied for any jobs yet.

                        </div>

                        :

                        <div className="row">

                            {

                                applications.map(app => (

                                    <div
                                        className="col-md-6 mb-4"
                                        key={app.id}
                                    >

                                        <div
                                            className="card shadow-lg h-100"
                                            style={{
                                                borderRadius: "18px"
                                            }}
                                        >

                                            <div className="card-body">

                                                <h4
                                                    className="text-primary"
                                                >

                                                    Application #{app.id}

                                                </h4>

                                                <hr />

                                                <p>

                                                    <strong>

                                                        Student ID

                                                    </strong>

                                                    <br />

                                                    {app.student_id}

                                                </p>

                                                <p>

                                                    <strong>

                                                        Job ID

                                                    </strong>

                                                    <br />

                                                    {app.job_id}

                                                </p>

                                                <p>

                                                    <strong>

                                                        Status

                                                    </strong>

                                                    <br />

                                                    <span
                                                        className="badge bg-success"
                                                    >

                                                        {app.status}

                                                    </span>

                                                </p>

                                            </div>

                                        </div>

                                    </div>

                                ))

                            }

                        </div>

            }

        </div>

    );

}

export default StudentDashboard;