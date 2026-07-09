import { useEffect, useState } from "react";
import api from "../services/api";

function Jobs() {

    const [jobs, setJobs] = useState([]);
    const [loading, setLoading] = useState(true);

    useEffect(() => {
        loadJobs();
    }, []);

    const loadJobs = async () => {

        try {

            const response = await api.get("/jobs");

            setJobs(response.data);

        } catch (error) {

            console.log(error);
            alert("Unable to load jobs.");

        } finally {

            setLoading(false);

        }

    };

    const applyJob = async (jobId) => {

        const studentId = localStorage.getItem("student_id");

        if (!studentId) {

            alert("Please login as Student.");

            return;

        }

        try {

            const response = await api.post(
                "/applications/apply",
                {
                    student_id: Number(studentId),
                    job_id: jobId
                }
            );

            if (response.data.error) {

                alert(response.data.error);

                return;

            }

            alert("Application Submitted Successfully.");

        }

        catch (error) {

            console.log(error);

            alert("Server Error.");

        }

    };

    if (loading) {

        return (

            <div className="container mt-5 text-center">

                <h3>Loading Jobs...</h3>

            </div>

        );

    }

    return (

        <div className="container mt-5">

            <h1
                className="text-center fw-bold mb-5"
            >

                💼 Available Jobs

            </h1>

            {

                jobs.length === 0 ?

                    <div className="alert alert-info text-center">

                        No Jobs Available.

                    </div>

                    :

                    <div className="row">

                        {

                            jobs.map(job => (

                                <div
                                    className="col-lg-4 col-md-6 mb-4"
                                    key={job.id}
                                >

                                    <div
                                        className="card shadow-lg h-100"
                                        style={{
                                            borderRadius: "18px"
                                        }}
                                    >

                                        <div className="card-body">

                                            <div className="text-center">

                                                <div
                                                    style={{
                                                        fontSize: "60px"
                                                    }}
                                                >
                                                    🏢
                                                </div>

                                                <h3
                                                    className="text-primary mt-2"
                                                >
                                                    {job.company}
                                                </h3>

                                            </div>

                                            <hr />

                                            <h4>

                                                {job.title}

                                            </h4>

                                            <p
                                                className="text-muted"
                                            >

                                                {job.description}

                                            </p>

                                            <div className="mt-3">

                                                <p>

                                                    📍 <strong>Location:</strong>

                                                    {" "}

                                                    {job.location}

                                                </p>

                                                <p>

                                                    💰 <strong>Package:</strong>

                                                    {" "}

                                                    {job.package} LPA

                                                </p>

                                            </div>

                                        </div>

                                        <div className="card-footer bg-white border-0">

                                            <button

                                                className="btn btn-success w-100"

                                                onClick={() => applyJob(job.id)}

                                            >

                                                Apply Now

                                            </button>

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

export default Jobs;