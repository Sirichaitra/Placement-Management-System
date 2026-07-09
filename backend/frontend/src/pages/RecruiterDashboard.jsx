import { useEffect, useState } from "react";
import { Link } from "react-router-dom";
import api from "../services/api";

function RecruiterDashboard() {

    const recruiterId = localStorage.getItem("recruiter_id");
    const company = localStorage.getItem("company_name");

    const [jobs, setJobs] = useState([]);

    useEffect(() => {
        loadJobs();
    }, []);

    const loadJobs = async () => {

        try {

            const response = await api.get("/jobs");

            const recruiterJobs = response.data.filter(
                job => Number(job.recruiter_id) === Number(recruiterId)
            );

            setJobs(recruiterJobs);

        } catch (error) {

            console.log(error);
            alert("Unable to fetch jobs.");

        }

    };

    return (

        <div className="container mt-5">

            <div className="row mb-4">

                <div className="col-md-12">

                    <div
                        className="card shadow-lg p-4 text-white"
                        style={{
                            background:
                                "linear-gradient(135deg,#2563eb,#06b6d4)"
                        }}
                    >

                        <h2>
                            Welcome, {company}
                        </h2>

                        <p className="mb-0">
                            Manage your posted jobs and recruit talented students.
                        </p>

                    </div>

                </div>

            </div>

            <div className="row mb-4">

                <div className="col-md-4">

                    <div className="card shadow text-center p-4">

                        <h5>Total Jobs Posted</h5>

                        <h1 className="text-primary">
                            {jobs.length}
                        </h1>

                    </div>

                </div>

                <div className="col-md-4">

                    <div className="card shadow text-center p-4">

                        <h5>Company</h5>

                        <h4 className="text-success">
                            {company}
                        </h4>

                    </div>

                </div>

                <div className="col-md-4">

                    <div className="card shadow text-center p-4">

                        <Link
                            to="/post-job"
                            className="btn btn-success mt-3"
                        >
                            + Post New Job
                        </Link>

                    </div>

                </div>

            </div>

            <h3 className="mb-4">
                My Posted Jobs
            </h3>

            {

                jobs.length === 0 ?

                    <div className="alert alert-warning">

                        No Jobs Posted Yet.

                    </div>

                    :

                    <div className="row">

                        {

                            jobs.map(job => (

                                <div
                                    className="col-md-6 mb-4"
                                    key={job.id}
                                >

                                    <div className="card shadow-lg h-100">

                                        <div className="card-body">

                                            <h4 className="text-primary">
                                                {job.title}
                                            </h4>

                                            <hr />

                                            <p>
                                                {job.description}
                                            </p>

                                            <p>
                                                <strong>Package :</strong>{" "}
                                                {job.package} LPA
                                            </p>

                                            <p>
                                                <strong>Location :</strong>{" "}
                                                {job.location}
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

export default RecruiterDashboard;