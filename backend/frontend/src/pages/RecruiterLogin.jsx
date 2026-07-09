import { useState } from "react";
import { Link, useNavigate } from "react-router-dom";
import api from "../services/api";

function RecruiterLogin() {

    const navigate = useNavigate();

    const [login, setLogin] = useState({
        email: "",
        password: ""
    });

    const [error, setError] = useState("");
    const [success, setSuccess] = useState("");

    const handleChange = (e) => {
        setLogin({
            ...login,
            [e.target.name]: e.target.value
        });
    };

    const handleSubmit = async (e) => {

        e.preventDefault();

        setError("");
        setSuccess("");

        if (!login.email || !login.password) {
            setError("Please fill all fields.");
            return;
        }

        try {

            const response = await api.post(
                "/recruiters/login",
                login
            );

            if (response.data.error) {
                setError(response.data.error);
                return;
            }

            setSuccess(response.data.message);

            localStorage.setItem(
                "recruiter_id",
                response.data.recruiter_id
            );

            localStorage.setItem(
                "company_name",
                response.data.company
            );

            setTimeout(() => {
                navigate("/recruiter-dashboard");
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
                    Recruiter Login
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
                            Email
                        </label>

                        <input
                            type="email"
                            className="form-control"
                            name="email"
                            value={login.email}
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
                            value={login.password}
                            onChange={handleChange}
                        />

                    </div>

                    <button
                        className="btn btn-primary w-100"
                        type="submit"
                    >
                        Login
                    </button>

                </form>

                <div className="text-center mt-4">

                    Don't have an account?

                    <br />

                    <Link to="/recruiter/register">
                        Register Here
                    </Link>

                </div>

            </div>

        </div>

    );

}

export default RecruiterLogin;