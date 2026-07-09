import { useState } from "react";
import { Link, useNavigate } from "react-router-dom";
import api from "../services/api";

function StudentLogin() {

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
                "/students/login",
                login
            );

            if (response.data.error) {
                setError(response.data.error);
                return;
            }

            setSuccess(response.data.message);

            localStorage.setItem(
                "student_id",
                response.data.student_id
            );

            localStorage.setItem(
                "student_name",
                response.data.name
            );

            setTimeout(() => {
                navigate("/student-dashboard");
            }, 1500);

        } catch (err) {
            setError("Server Error");
        }
    };

    return (

        <div
            className="container d-flex justify-content-center align-items-center"
            style={{ minHeight: "90vh" }}
        >

            <div
                className="card shadow-lg p-4"
                style={{ width: "500px" }}
            >

                <h2 className="text-center text-primary mb-4">
                    Student Login
                </h2>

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
                        <label>Email</label>
                        <input
                            type="email"
                            className="form-control"
                            name="email"
                            value={login.email}
                            onChange={handleChange}
                        />
                    </div>

                    <div className="mb-3">
                        <label>Password</label>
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

                <div className="text-center mt-3">

                    Don't have an account?

                    <br />

                    <Link to="/student/register">
                        Register Here
                    </Link>

                </div>

            </div>

        </div>

    );
}

export default StudentLogin;