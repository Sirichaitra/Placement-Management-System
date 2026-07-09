import { useState } from "react";
import { Link, useNavigate } from "react-router-dom";
import api from "../services/api";

function RecruiterRegister() {

    const navigate = useNavigate();

    const [recruiter, setRecruiter] = useState({
        company_name: "",
        email: "",
        password: ""
    });

    const [error, setError] = useState("");
    const [success, setSuccess] = useState("");

    const handleChange = (e) => {
        setRecruiter({
            ...recruiter,
            [e.target.name]: e.target.value
        });
    };

    const handleSubmit = async (e) => {

        e.preventDefault();

        setError("");
        setSuccess("");

        if (
            !recruiter.company_name ||
            !recruiter.email ||
            !recruiter.password
        ) {
            setError("Please fill all fields.");
            return;
        }

        try {

            const response = await api.post(
                "/recruiters/register",
                recruiter
            );

            if (response.data.error) {
                setError(response.data.error);
                return;
            }

            setSuccess(response.data.message);

            setTimeout(() => {
                navigate("/recruiter/login");
            }, 1500);

        } catch (err) {
            setError("Server not responding.");
        }

    };

    return (

        <div
            className="container d-flex justify-content-center align-items-center"
            style={{ minHeight: "90vh" }}
        >

            <div
                className="card shadow-lg p-4"
                style={{
                    width: "550px",
                    borderRadius: "15px"
                }}
            >

                <h1
                    className="text-center text-primary mb-4"
                >
                    Recruiter Registration
                </h1>

                {error &&
                    <div className="alert alert-danger">
                        {error}
                    </div>
                }

                {success &&
                    <div className="alert alert-success">
                        {success}
                    </div>
                }

                <form onSubmit={handleSubmit}>

                    <div className="mb-3">

                        <label className="form-label">
                            Company Name
                        </label>

                        <input
                            type="text"
                            className="form-control"
                            name="company_name"
                            value={recruiter.company_name}
                            onChange={handleChange}
                        />

                    </div>

                    <div className="mb-3">

                        <label className="form-label">
                            Company Email
                        </label>

                        <input
                            type="email"
                            className="form-control"
                            name="email"
                            value={recruiter.email}
                            onChange={handleChange}
                        />

                    </div>

                    <div className="mb-4">

                        <label className="form-label">
                            Password
                        </label>

                        <input
                            type="password"
                            className="form-control"
                            name="password"
                            value={recruiter.password}
                            onChange={handleChange}
                        />

                    </div>

                    <button
                        type="submit"
                        className="btn btn-primary w-100"
                    >
                        Register
                    </button>

                </form>

                <div className="text-center mt-4">

                    Already have an account?

                    <br />

                    <Link to="/recruiter/login">
                        Login Here
                    </Link>

                </div>

            </div>

        </div>

    );

}

export default RecruiterRegister;