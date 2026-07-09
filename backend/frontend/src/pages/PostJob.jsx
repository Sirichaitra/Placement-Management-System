import { useEffect, useState } from "react";
import api from "../services/api";

function PostJob() {

    const recruiterId = localStorage.getItem("recruiter_id");

    const [job, setJob] = useState({
        recruiter_id: recruiterId,
        title: "",
        description: "",
        package: "",
        location: ""
    });

    const [jobs, setJobs] = useState([]);

    const handleChange = (e) => {

        setJob({
            ...job,
            [e.target.name]: e.target.value
        });

    };

    const loadJobs = async () => {

        const response = await api.get("/jobs");

        const myJobs = response.data.filter(
            j => j.recruiter_id == recruiterId
        );

        setJobs(myJobs);

    };

    useEffect(() => {

        loadJobs();

    }, []);

    const submit = async (e) => {

        e.preventDefault();

        const response = await api.post(
            "/jobs/create",
            {
                recruiter_id: Number(recruiterId),
                title: job.title,
                description: job.description,
                package: Number(job.package),
                location: job.location
            }
        );

        alert(response.data.message);

        setJob({
            recruiter_id: recruiterId,
            title: "",
            description: "",
            package: "",
            location: ""
        });

        loadJobs();

    };

    return (

        <div className="container mt-5">

            <div className="row">

                <div className="col-md-5">

                    <div className="card shadow p-4">

                        <h2>Post Job</h2>

                        <form onSubmit={submit}>

                            <input
                                className="form-control mb-3"
                                placeholder="Job Title"
                                name="title"
                                value={job.title}
                                onChange={handleChange}
                            />

                            <textarea
                                className="form-control mb-3"
                                rows="4"
                                placeholder="Description"
                                name="description"
                                value={job.description}
                                onChange={handleChange}
                            />

                            <input
                                className="form-control mb-3"
                                placeholder="Package"
                                name="package"
                                value={job.package}
                                onChange={handleChange}
                            />

                            <input
                                className="form-control mb-3"
                                placeholder="Location"
                                name="location"
                                value={job.location}
                                onChange={handleChange}
                            />

                            <button
                                className="btn btn-success w-100"
                            >
                                Post Job
                            </button>

                        </form>

                    </div>

                </div>

                <div className="col-md-7">

                    <h2 className="mb-4">

                        My Jobs

                    </h2>

                    {

                        jobs.map(job => (

                            <div
                                className="card shadow mb-3 p-3"
                                key={job.id}
                            >

                                <h4>

                                    {job.title}

                                </h4>

                                <p>

                                    {job.description}

                                </p>

                                <b>

                                    {job.package} LPA

                                </b>

                                <br />

                                {job.location}

                            </div>

                        ))

                    }

                </div>

            </div>

        </div>

    );

}

export default PostJob;